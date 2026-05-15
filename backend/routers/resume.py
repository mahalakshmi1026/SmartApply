from fastapi import APIRouter, Depends, File, UploadFile, HTTPException
from routers.auth import get_current_user
from database import get_database
from config import settings
from utils.parser import parse_resume
import os
import shutil
from bson import ObjectId

router = APIRouter()

@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_current_user)
):
    if not file.filename.endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are allowed")
    
    file_path = os.path.join(settings.UPLOAD_DIR, f"{str(current_user['_id'])}_{file.filename}")
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    
    try:
        parsed_data = parse_resume(file_path)
    except Exception as e:
        os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"Error parsing resume: {str(e)}")
    
    db = get_database()
    await db.users.update_one(
        {"_id": current_user["_id"]},
        {"$set": {
            "resume_path": file_path,
            "skills": parsed_data["skills"],
            "role": parsed_data["role"]
        }}
    )
    
    return {
        "message": "Resume uploaded and parsed successfully",
        "skills": parsed_data["skills"],
        "role": parsed_data["role"],
        "resume_path": file_path
    }

@router.get("/data")
async def get_resume_data(current_user: dict = Depends(get_current_user)):
    return {
        "skills": current_user.get("skills", []),
        "role": current_user.get("role", ""),
        "resume_path": current_user.get("resume_path", "")
    }
