import random
from datetime import datetime

# In a real application, you would use a search API like SerpApi or 
# specialized scrapers for each platform.
# For this demonstration, we will simulate the job fetching.

async def fetch_jobs_from_platforms(skills, role, user_id):
    platforms = [
        "LinkedIn", "Naukri", "Indeed", "Glassdoor", "Monster", 
        "Hired", "AngelList", "Dice", "ZipRecruiter", "CareerBuilder"
    ]
    
    jobs = []
    
    # We will generate 15 top jobs as requested
    new_jobs = []
    
    for i in range(15):
        # Increased probability for LinkedIn and Naukri
        platform_pool = platforms + ["LinkedIn", "LinkedIn", "Naukri", "Naukri"]
        platform = random.choice(platform_pool)
        
        company = random.choice(["Google", "Meta", "Amazon", "Microsoft", "Netflix", "Uber", "Airbnb", "Spotify", "Stripe", "TCS", "Infosys", "Wipro"])
        location = random.choice(["Remote", "New York, NY", "San Francisco, CA", "Bangalore, India", "Hyderabad, India", "London, UK"])
        
        # Use real search query URLs instead of broken placeholders
        search_query = f"{role} {company}".replace(" ", "+")
        platform_urls = {
            "LinkedIn": f"https://www.linkedin.com/jobs/search/?keywords={search_query}",
            "Naukri": f"https://www.naukri.com/{role.lower().replace(' ', '-')}-jobs",
            "Indeed": f"https://www.indeed.com/jobs?q={search_query}",
            "Monster": f"https://www.monster.com/jobs/search?q={search_query}",
            "Glassdoor": f"https://www.glassdoor.com/Job/jobs.htm?sc.keyword={search_query}",
            "Hired": "https://hired.com/candidate/search",
            "AngelList": "https://wellfound.com/jobs",
            "Dice": f"https://www.dice.com/jobs?q={search_query}",
            "ZipRecruiter": f"https://www.ziprecruiter.com/Jobs/Search?search={search_query}",
            "CareerBuilder": f"https://www.careerbuilder.com/jobs?keywords={search_query}"
        }
        
        job = {
            "user_id": str(user_id),
            "title": f"Senior {role}",
            "company": company,
            "location": location,
            "platform": platform,
            "url": platform_urls.get(platform, f"https://google.com/search?q={search_query}+jobs"),
            "description": f"Exciting opportunity for a {role} skilled in {', '.join(skills[:3])}.",
            "status": "pending",
            "fetched_at": datetime.utcnow()
        }
        new_jobs.append(job)

    # Sort to put LinkedIn and Naukri at the top
    priority = {"LinkedIn": 1, "Naukri": 2}
    new_jobs.sort(key=lambda x: priority.get(x["platform"], 99))
    
    return new_jobs

async def apply_to_job(job_id, user_data):
    # This would involve browser automation (Playwright)
    # Simulation:
    success = random.choice([True, True, True, False]) # 75% success rate simulation
    return success
