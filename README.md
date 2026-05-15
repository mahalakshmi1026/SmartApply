# SmartApply: Automated Job Application Platform 🚀

SmartApply is a premium, full-stack automated job application ecosystem designed to streamline the job hunt. By leveraging AI-powered resume parsing and multi-platform job aggregation, it fetches relevant opportunities and allows for one-click mass applications with secure human verification.

## ✨ Key Features

- **Premium Glassmorphic UI**: A modern, high-end dashboard built with React, Tailwind CSS v4, and Framer Motion for a stunning user experience.
- **AI Resume Intelligence**: Automatically extracts your role and skills from PDF/DOCX resumes to build a targeted job profile.
- **Multi-Platform Aggregation**: Scans the Top 10 job platforms (LinkedIn, Naukri, Indeed, Glassdoor, etc.) specifically prioritizing your favorite platforms.
- **Daily Automated Fetching**: A built-in scheduler fetches the **Top 15 jobs every day at 6:00 AM** sharp, so you wake up to new opportunities.
- **One-Click Mass Apply**: Apply to all 15 jobs simultaneously with a single click.
- **Secure Dynamic Captcha**: Ensures human-in-the-loop security with a unique, randomly generated captcha for every batch application.
- **Email Notifications**: Automatically sends a detailed summary report to your email after the application process is complete.

## 🛠 Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS v4, Lucide React, Framer Motion, Axios.
- **Backend**: Python, FastAPI (Asynchronous), Pydantic v2, APScheduler.
- **Database**: MongoDB (Motor Async Driver).
- **Security**: JWT Authentication, PBKDF2 Password Hashing.
- **Parsing**: PyMuPDF (PDF), python-docx (DOCX).

## 🚀 Getting Started

### Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   python -m uvicorn main:app --reload
   ```

### Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📧 Configuration
Update the `backend/config.py` file with your MongoDB URI and SMTP credentials (Gmail/Brevo) to enable the email notification system.

## 📄 License
This project is licensed under the MIT License.
