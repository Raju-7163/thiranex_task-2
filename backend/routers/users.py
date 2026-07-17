from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import curd
import schemas
from auth import verify_password, create_access_token
from database import SessionLocal


router=APIRouter()

def get_db():
    db=SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/register")
def register(
    user:schemas.usercreate,
    db:Session=Depends(get_db)):
    existing_user=curd.get_user_by_email(
        db,
        user.email
    )
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="email already registered"
        )
    new_user=curd.create_user(
        db,user
    )
    return {
        "message":"user registered successfully",
        "user_id":new_user.id
    }

@router.post("/login")
def login(user:schemas.userLogin,
          db:Session=Depends(get_db)):
    db_user=curd.get_user_by_email(
        db,user.email
    )
    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="invalid email or password"
        )
    if not verify_password(
        user.password,
        db_user.password
    ):
        raise HTTPException(
        status_code=401,
        detail="Invalid email or password"
    )
    token = create_access_token(
    {
        "sub": db_user.email
    }
)
    return {
    "access_token": token,
    "token_type": "bearer"
}