from app.services.groq_service import extract_complaint
from app.services.summary_service import generate_summary


def extract_fields_node(state):
    """
    Extract complaint fields from uploaded PDF text using Groq.
    """

    result = extract_complaint(state["text"])

    state["complaint_source"] = result.get("complaint_source", "")
    state["customer_name"] = result.get("customer_name", "")
    state["product_name"] = result.get("product_name", "")
    state["batch_number"] = result.get("batch_number", "")
    state["complaint_type"] = result.get("complaint_type", "")
    state["description"] = result.get("description", "")
    state["severity"] = result.get("severity", "")
    state["priority"] = result.get("priority", "")

    return state


def summary_node(state):
    """
    Generate AI Investigation Summary.
    """

    class Complaint:
        pass

    complaint = Complaint()

    complaint.complaint_source = state.get("complaint_source", "")
    complaint.customer_name = state.get("customer_name", "")
    complaint.product_name = state.get("product_name", "")
    complaint.batch_number = state.get("batch_number", "")
    complaint.complaint_type = state.get("complaint_type", "")
    complaint.description = state.get("description", "")
    complaint.severity = state.get("severity", "")
    complaint.priority = state.get("priority", "")

    summary = generate_summary(complaint)

    state["summary"] = summary.get("summary", "")
    state["root_cause"] = summary.get("root_cause", "")
    state["department"] = summary.get("department", "")
    state["recommendation"] = summary.get("recommended_action", "")
    state["confidence"] = summary.get("confidence", "")

    return state


def risk_score_node(state):
    """
    Calculate complaint risk score.
    """

    severity = state.get("severity", "").lower()
    priority = state.get("priority", "").lower()

    if severity == "high" and priority in ["urgent", "critical"]:
        score = 95
    elif severity == "high":
        score = 85
    elif severity == "medium":
        score = 60
    elif severity == "low":
        score = 25
    else:
        score = 50

    state["risk_score"] = score

    return state