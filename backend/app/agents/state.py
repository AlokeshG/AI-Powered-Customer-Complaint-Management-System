from typing import TypedDict


class ComplaintState(TypedDict):
    # Raw extracted PDF text
    text: str

    # Complaint Details
    complaint_source: str
    customer_name: str
    product_name: str
    batch_number: str
    complaint_type: str
    description: str

    # AI Classification
    severity: str
    priority: str

    # AI Investigation
    summary: str
    root_cause: str
    department: str
    recommendation: str
    confidence: str

    # Risk Analysis
    risk_score: int