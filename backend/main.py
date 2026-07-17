from fastapi import FastAPI
from database import engine
from models import Base
from routers.users import router as user_router
from routers.tasks import router as task_router

app=FastAPI()
app.include_router(user_router)
app.include_router(task_router)
Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return "welcome to taskify"