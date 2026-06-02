from fastapi import APIRouter
from models.user import UserRegister, UserLogin
from db import get_connection
import oracledb
from services.auth_service import hash_password, verify_password, create_access_token

router = APIRouter()


@router.post("/register")
def register_user(user: UserRegister):
    try:
        conn = get_connection()
        cursor = conn.cursor()

        hashed_password = hash_password(user.password)

        cursor.execute("""
            INSERT INTO USERS (name, email, password_hash, role, department)
            VALUES (:1, :2, :3, 'employee', :4)
        """, (
            user.name,
            user.email,
            hashed_password,
            user.department
        ))

        conn.commit()

        cursor.close()
        conn.close()

        return {
            "message": "User registered successfully"
        }

    except oracledb.IntegrityError:
        return {
            "message": "Email already exists. Please use another email."
        }

    except Exception as e:
        return {
            "message": "Registration failed",
            "error": str(e)
        }


@router.post("/login")
def login_user(user: UserLogin):
    try:
        conn = get_connection()
        cursor = conn.cursor()

        cursor.execute("""
            SELECT user_id, name, email, password_hash, role, department
            FROM USERS
            WHERE email = :1
        """, (user.email,))

        result = cursor.fetchone()

        cursor.close()
        conn.close()

        if result is None:
            return {
                "message": "Invalid email or password"
            }

        stored_password = result[3]

        password_valid = False

        if stored_password.startswith("$2b$"):
            password_valid = verify_password(user.password, stored_password)
        else:
            password_valid = user.password == stored_password

        if not password_valid:
            return {
                "message": "Invalid email or password"
                }

        token = create_access_token({
            "user_id": result[0],
            "role": result[4]
        })

        return {
            "message": "Login successful",
            "access_token": token,
            "user_id": result[0],
            "name": result[1],
            "email": result[2],
            "role": result[4],
            "department": result[5]
        }

    except Exception as e:
        return {
            "message": "Login failed",
            "error": str(e)
        }


@router.post("/logout")
def logout_user():
    return {
        "message": "Logout successful"
    }