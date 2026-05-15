from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, List, Annotated
from datetime import datetime
from bson import ObjectId
from pydantic.functional_validators import BeforeValidator

# Pydantic v2 way to handle MongoDB ObjectId
PyObjectId = Annotated[str, BeforeValidator(str)]

class UserBase(BaseModel):
    email: EmailStr
    full_name: str

class UserCreate(UserBase):
    password: str

class UserInDB(UserBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    hashed_password: str
    resume_path: Optional[str] = None
    skills: List[str] = []
    role: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

class UserResponse(UserBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: str
    resume_path: Optional[str] = None
    skills: List[str] = []
    role: Optional[str] = None
