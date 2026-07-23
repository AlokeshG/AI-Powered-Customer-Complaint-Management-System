from sqlalchemy import Column, Integer, String

from app.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_source = Column(String)
    customer_name = Column(String)
    product_name = Column(String)
    batch_number = Column(String)
    complaint_type = Column(String)
    description = Column(String)

    severity = Column(String)
    priority = Column(String)

    # AI Analysis
    summary = Column(String)
    root_cause = Column(String)
    department = Column(String)
    recommendation = Column(String)
    confidence = Column(String)
    risk_score = Column(Integer)

    # Workflow
    status = Column(String, default="New")