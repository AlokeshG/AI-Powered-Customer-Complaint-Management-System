from langgraph.graph import StateGraph, END

from app.agents.state import ComplaintState
from app.agents.nodes import (
    extract_fields_node,
    summary_node,
    risk_score_node,
)

workflow = StateGraph(ComplaintState)

workflow.add_node(
    "extract_fields",
    extract_fields_node,
)

workflow.add_node(
    "summary",
    summary_node,
)

workflow.add_node(
    "risk",
    risk_score_node,
)

workflow.set_entry_point("extract_fields")

workflow.add_edge(
    "extract_fields",
    "summary",
)

workflow.add_edge(
    "summary",
    "risk",
)

workflow.add_edge(
    "risk",
    END,
)

graph = workflow.compile()