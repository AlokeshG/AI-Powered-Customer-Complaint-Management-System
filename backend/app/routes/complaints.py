from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.database import SessionLocal
from app.models import Complaint
from app.schemas import ComplaintCreate, ComplaintResponse
from app.services.summary_service import generate_summary

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# -----------------------------
# Create Complaint
# -----------------------------
@router.post("/", response_model=ComplaintResponse)
def create_complaint(
    complaint: ComplaintCreate,
    db: Session = Depends(get_db),
):
    new_complaint = Complaint(**complaint.model_dump())

    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)

    return new_complaint


# -----------------------------
# Get All Complaints
# Search + Filters
# -----------------------------
@router.get("/", response_model=list[ComplaintResponse])
def get_complaints(
    search: str = Query(default=""),
    severity: str = Query(default=""),
    priority: str = Query(default=""),
    status: str = Query(default=""),
    db: Session = Depends(get_db),
):
    query = db.query(Complaint)

    # Search
    if search:
        query = query.filter(
            or_(
                Complaint.customer_name.ilike(f"%{search}%"),
                Complaint.product_name.ilike(f"%{search}%"),
                Complaint.batch_number.ilike(f"%{search}%"),
                Complaint.complaint_type.ilike(f"%{search}%"),
            )
        )

    # Severity Filter
    if severity and severity != "All":
        query = query.filter(Complaint.severity == severity)

    # Priority Filter
    if priority and priority != "All":
        query = query.filter(Complaint.priority == priority)

    # Status Filter
    if status and status != "All":
        query = query.filter(Complaint.status == status)

    return query.all()


# -----------------------------
# Get Single Complaint
# -----------------------------
@router.get("/{complaint_id}", response_model=ComplaintResponse)
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db),
):
    complaint = (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    return complaint


# -----------------------------
# AI Investigation Summary
# -----------------------------
@router.get("/{complaint_id}/summary")
def complaint_summary(
    complaint_id: int,
    db: Session = Depends(get_db),
):
    complaint = (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    return generate_summary(complaint)


# -----------------------------
# Update Complaint Status
# -----------------------------
@router.put("/{complaint_id}/status", response_model=ComplaintResponse)
def update_complaint_status(
    complaint_id: int,
    status: str,
    db: Session = Depends(get_db),
):
    complaint = (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    complaint.status = status

    db.commit()
    db.refresh(complaint)

    return complaint


# -----------------------------
# Delete Complaint
# -----------------------------
@router.delete("/{complaint_id}")
def delete_complaint(
    complaint_id: int,
    db: Session = Depends(get_db),
):
    complaint = (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )

    if complaint is None:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found",
        )

    db.delete(complaint)
    db.commit()

    return {
        "message": "Complaint deleted successfully"
    }