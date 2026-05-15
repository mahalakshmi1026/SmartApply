from fastapi import APIRouter, Depends, HTTPException
from routers.auth import get_current_user
from database import get_database
from models.job import JobResponse
from utils.scraper import fetch_jobs_from_platforms, apply_to_job
from typing import List
from bson import ObjectId

router = APIRouter()

@router.get("/fetch", response_model=List[JobResponse])
async def fetch_new_jobs(current_user: dict = Depends(get_current_user)):
    skills = current_user.get("skills", [])
    role = current_user.get("role", "Software Engineer")
    
    if not skills:
        raise HTTPException(status_code=400, detail="Please upload your resume first to extract skills")
    
    new_jobs = await fetch_jobs_from_platforms(skills, role, current_user["_id"])
    
    db = get_database()
    # Clear old pending jobs for this user
    await db.jobs.delete_many({"user_id": str(current_user["_id"]), "status": "pending"})
    
    # Insert new jobs
    await db.jobs.insert_many(new_jobs)
    
    # Return formatted jobs
    jobs_cursor = db.jobs.find({"user_id": str(current_user["_id"]), "status": "pending"})
    results = []
    async for job in jobs_cursor:
        job["id"] = str(job["_id"])
        results.append(job)
    
    return results

@router.get("/list", response_model=List[JobResponse])
async def get_jobs(current_user: dict = Depends(get_current_user)):
    db = get_database()
    jobs_cursor = db.jobs.find({"user_id": str(current_user["_id"])})
    results = []
    async for job in jobs_cursor:
        job["id"] = str(job["_id"])
        results.append(job)
    return results

from utils.email import send_completion_email

@router.post("/apply-all")
async def apply_all(captcha: str, expected: str, current_user: dict = Depends(get_current_user)):
    if captcha.upper() != expected.upper(): 
        raise HTTPException(status_code=400, detail="Invalid Captcha")
    
    db = get_database()
    pending_jobs = db.jobs.find({"user_id": str(current_user["_id"]), "status": "pending"})
    
    applied_count = 0
    failed_count = 0
    
    async for job in pending_jobs:
        success = await apply_to_job(str(job["_id"]), current_user)
        if success:
            await db.jobs.update_one({"_id": job["_id"]}, {"$set": {"status": "applied"}})
            applied_count += 1
        else:
            await db.jobs.update_one({"_id": job["_id"]}, {"$set": {"status": "failed"}})
            failed_count += 1
            
    await send_completion_email(current_user["email"], applied_count, failed_count)
    
    return {
        "message": "Application process complete",
        "applied": applied_count,
        "failed": failed_count
    }
