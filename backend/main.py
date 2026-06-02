from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import auth,tickets,admin

app = FastAPI(title="Helpdesk API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

app.include_router(auth.router, prefix="/auth")
app.include_router(tickets.router, prefix="/tickets")
app.include_router(admin.router, prefix="/admin")
@app.get("/")
def home():
    return {"message": "AI Helpdesk Backend Running"}