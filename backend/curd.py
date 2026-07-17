from  sqlalchemy.orm import Session
import models,schemas
from auth import hash_password

def create_user(db:Session,user:schemas.usercreate):
    db_user=models.User(
        username=user.username,
        email=user.email,
        password=hash_password(user.password)
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user_by_email(db:Session,email:str):
    return db.query(models.User).filter(
        models.User.email==email
    ).first()

def create_task(db:Session,task:schemas.TaskCreate,user_id:int):
    db_task=models.Task(
        title=task.title,
        category=task.category,
        priority=task.priority,
        due_date=task.due_date,
        user_id=user_id
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def get_tasks(db:Session,user_id:int):
    return db.query(models.Task).filter(
        models.Task.user_id==user_id
    ).all()

def update_task(db: Session, task_id: int, updated_task: schemas.TaskUpdate):

    task = db.query(models.Task).filter(
        models.Task.id == task_id
    ).first()

    if task:

        task.title = updated_task.title
        task.category = updated_task.category
        task.priority = updated_task.priority
        task.completed = updated_task.completed
        task.due_date = updated_task.due_date

        db.commit()
        db.refresh(task)

    return task

def delete_task(db:Session,task_id:int):
    task=db.query(models.Task).filter(
        models.Task.id==task_id
    ).first()
    if task:
        db.delete(task)
        db.commit()
    return task