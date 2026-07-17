from passlib.context import CryptContext
from jose import JWTError,jwt
from datetime import datetime,timedelta
from fastapi import Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from database import SessionLocal
import curd

pwd_context=CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

SECRET_KEY = "this_is_my_super_secret_key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="login"
)

def hash_password(password:str):
    return pwd_context.hash(password)

def verify_password(
        plain_password:str,
        hashed_password:str
):
    return pwd_context.verify(
        plain_password,
        hashed_password
    )

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt

def verify_token(token: str):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        email = payload.get("sub")

        if email is None:

            raise HTTPException(
                status_code=401,
                detail="Invalid Token"
            )

        return email

    except JWTError:

        raise HTTPException(
            status_code=401,
            detail="Invalid Token"
        )
    
def get_current_user(
    token: str = Depends(oauth2_scheme)
):

    email = verify_token(token)

    db = SessionLocal()

    try:

        user = curd.get_user_by_email(
            db,
            email
        )

        if not user:

            raise HTTPException(
                status_code=401,
                detail="User not found"
            )

        return user

    finally:

        db.close()