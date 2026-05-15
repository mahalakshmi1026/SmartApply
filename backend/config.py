from pydantic_settings import BaseSettings, SettingsConfigDict
import os

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")
    
    PROJECT_NAME: str = "SmartApply"
    MONGODB_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "smart_apply"
    SECRET_KEY: str = "your_secret_key_here"  # Change this in production
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    
    # Email settings
    MAIL_USERNAME: str = os.getenv("MAIL_USERNAME", "example@gmail.com")
    MAIL_PASSWORD: str = os.getenv("MAIL_PASSWORD", "password")
    MAIL_FROM: str = os.getenv("MAIL_FROM", "example@gmail.com")
    MAIL_PORT: int = 587
    MAIL_SERVER: str = "smtp.gmail.com"
    MAIL_STARTTLS: bool = True
    MAIL_SSL_TLS: bool = False
    
    UPLOAD_DIR: str = "uploads/resumes"

settings = Settings()
