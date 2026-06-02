from pydantic import BaseModel

class UserRegister(BaseModel):
    name: str
    email: str
    password: str
    department: str

class UserLogin(BaseModel):
    email: str
    password: str