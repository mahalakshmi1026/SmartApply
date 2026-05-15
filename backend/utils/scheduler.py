from apscheduler.schedulers.asyncio import AsyncIOScheduler
from database import get_database
from utils.scraper import fetch_jobs_from_platforms
import logging

scheduler = AsyncIOScheduler()

async def daily_job_fetch():
    print("Running daily job fetch at 6:00 AM")
    db = get_database()
    users_cursor = db.users.find({"resume_path": {"$ne": None}})
    
    async for user in users_cursor:
        skills = user.get("skills", [])
        role = user.get("role", "Software Engineer")
        
        new_jobs = await fetch_jobs_from_platforms(skills, role, user["_id"])
        
        # Clear old pending jobs
        await db.jobs.delete_many({"user_id": str(user["_id"]), "status": "pending"})
        # Insert new jobs
        await db.jobs.insert_many(new_jobs)
        
        print(f"Fetched jobs for user: {user['email']}")

def start_scheduler():
    # Run every day at 6:00 AM
    scheduler.add_job(daily_job_fetch, 'cron', hour=6, minute=0)
    scheduler.start()
    print("Scheduler started")
