from pydantic import BaseModel, Field, ConfigDict
from typing import Optional, Annotated
from datetime import datetime
from pydantic.functional_validators import BeforeValidator

PyObjectId = Annotated[str, BeforeValidator(str)]

class JobBase(BaseModel):
    title: str
    company: str
    location: str
    platform: str
    url: str
    description: Optional[str] = None

class JobInDB(JobBase):
    model_config = ConfigDict(
        populate_by_name=True,
        arbitrary_types_allowed=True,
    )
    
    id: Optional[PyObjectId] = Field(default=None, alias="_id")
    user_id: str
    status: str = "pending" # pending, applied, failed
    fetched_at: datetime = Field(default_factory=datetime.utcnow)

class JobResponse(JobBase):
    model_config = ConfigDict(from_attributes=True)
    
    id: str
    status: str
    fetched_at: datetime
