from fastapi import APIRouter
from pydantic import BaseModel

from app.services.groq_service import extract_complaint

router = APIRouter(prefix="/ai", tags=["AI"])

class ComplaintText(BaseModel):
    text: str

@router.post("/extract")
def extract(data: ComplaintText):

    result = extract_complaint(data.text)

    return result