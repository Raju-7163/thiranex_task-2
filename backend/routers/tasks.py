from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import curd
import schemas
from database import SessionLocal
from auth import get_current_user
import models

router = APIRouter()

def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()
        
@router.post("/tasks")
def create_task(
    task: schemas.TaskCreate,
    current_user: models.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    return curd.create_task(
        db,
        task,
        current_user.id
    )

@router.put("/tasks/{task_id}")
def update_task(
    task_id: int,
    updated_task: schemas.TaskUpdate,
    db: Session = Depends(get_db)
):

    task = curd.update_task(
        db,
        task_id,
        updated_task
    )

    if not task:
        return {"message": "Task not found"}

    return task

@router.delete("/tasks/{task_id}")
def delete_task(
    task_id: int,
    db: Session = Depends(get_db)
):

    task = curd.delete_task(
        db,
        task_id
    )

    if not task:
        return {"message": "Task not found"}

    return {"message": "Task deleted successfully"}