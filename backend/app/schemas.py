from typing import Optional
from pydantic import BaseModel


class ComplaintBase(BaseModel):
    complaint_source: str
    customer_name: str
    product_name: str
    batch_number: str
    complaint_type: str
    description: str
    severity: str
    priority: str

    # AI Analysis
    summary: Optional[str] = None
    root_cause: Optional[str] = None
    department: Optional[str] = None
    recommendation: Optional[str] = None
    confidence: Optional[str] = None
    risk_score: Optional[int] = None

    # Workflow
    status: str = "New"


class ComplaintCreate(ComplaintBase):
    pass


class ComplaintResponse(ComplaintBase):
    id: int

    class Config:
        from_attributes = True