from pydantic import BaseModel,EmailStr
from datetime import date

class usercreate(BaseModel):
    username:str
    email:EmailStr
    password:str

class userLogin(BaseModel):
    email:EmailStr
    password:str

class TaskCreate(BaseModel):
    title:str
    category:str
    priority:str
    due_date:date
class TaskUpdate(BaseModel):
    title:str
    category:str
    priority:str
    completed:bool
    due_date:date
class TaskResponse(BaseModel):
    id: int
    title: str
    category: str
    priority: str
    completed: bool
    due_date: date
    user_id: int

    class Config:
        from_attributes = True