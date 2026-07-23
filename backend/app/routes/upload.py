import os
import shutil

from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Complaint
from app.services.pdf_parser import extract_text_from_pdf
from app.agents.workflow import graph

router = APIRouter(prefix="/upload", tags=["Upload"])

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
async def upload_file(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
):
    try:
        # Save uploaded PDF
        file_path = os.path.join(UPLOAD_FOLDER, file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Extract text
        text = extract_text_from_pdf(file_path)

        if not text.strip():
            raise HTTPException(
                status_code=400,
                detail="No text found in the uploaded PDF."
            )

        # Initial state
        initial_state = {
            "text": text,

            "complaint_source": "",
            "customer_name": "",
            "product_name": "",
            "batch_number": "",
            "complaint_type": "",
            "description": "",

            "severity": "",
            "priority": "",

            "summary": "",
            "root_cause": "",
            "department": "",
            "recommendation": "",
            "confidence": "",

            "risk_score": 0,
        }

        # Run LangGraph
        result = graph.invoke(initial_state)

        # Save Complaint into Database
        complaint = Complaint(
            complaint_source=result.get("complaint_source", ""),
            customer_name=result.get("customer_name", ""),
            product_name=result.get("product_name", ""),
            batch_number=result.get("batch_number", ""),
            complaint_type=result.get("complaint_type", ""),
            description=result.get("description", ""),
            severity=result.get("severity", ""),
            priority=result.get("priority", ""),

            # AI Analysis
            summary=result.get("summary", ""),
            root_cause=result.get("root_cause", ""),
            department=result.get("department", ""),
            recommendation=result.get("recommendation", ""),
            confidence=result.get("confidence", ""),
            risk_score=result.get("risk_score", 0),

            # Workflow
            status="New",
        )

        db.add(complaint)
        db.commit()
        db.refresh(complaint)

        return {
            "success": True,
            "message": "Complaint uploaded successfully.",
            "complaint_id": complaint.id,
            "filename": file.filename,
            "complaint": {
                "id": complaint.id,
                "customer_name": complaint.customer_name,
                "product_name": complaint.product_name,
                "severity": complaint.severity,
                "priority": complaint.priority,
                "status": complaint.status,
                "summary": complaint.summary,
                "root_cause": complaint.root_cause,
                "department": complaint.department,
                "recommendation": complaint.recommendation,
                "confidence": complaint.confidence,
                "risk_score": complaint.risk_score,
            },
            "ai_result": result,
        }

    except Exception as e:
        print("UPLOAD ERROR:", e)
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )