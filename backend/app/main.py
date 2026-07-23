from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routes.upload import router as upload_router
from app.routes.complaints import router as complaint_router
from app.routes.ai import router as ai_router

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Complaint Management API",
    version="1.0.0",
)

# CORS Configuration
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routes
app.include_router(upload_router)
app.include_router(complaint_router)
app.include_router(ai_router)


@app.get("/")
def home():
    return {
        "status": "success",
        "message": "AI Complaint Management API Running"
    }


@app.on_event("startup")
def startup():
    print("🚀 AI Complaint Management API Started Successfully")