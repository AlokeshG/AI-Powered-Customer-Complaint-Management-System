import jsPDF from "jspdf";

export const downloadComplaintReport = (complaint, summary) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("AI Complaint Investigation Report", 20, 20);

  doc.setFontSize(12);

  let y = 40;

  const addLine = (label, value) => {
    doc.text(`${label}: ${value || "N/A"}`, 20, y);
    y += 10;
  };

  addLine("Complaint ID", complaint.id);
  addLine("Customer", complaint.customer_name);
  addLine("Product", complaint.product_name);
  addLine("Batch Number", complaint.batch_number);
  addLine("Complaint Type", complaint.complaint_type);
  addLine("Severity", complaint.severity);
  addLine("Priority", complaint.priority);
  addLine("Status", complaint.status);

  y += 5;

  doc.text("Description:", 20, y);
  y += 8;
  doc.text(doc.splitTextToSize(complaint.description || "", 170), 20, y);

  y += 30;

  doc.setFontSize(14);
  doc.text("AI Investigation", 20, y);

  y += 10;

  doc.setFontSize(12);

  addLine("Summary", summary?.summary);
  addLine("Root Cause", summary?.root_cause);
  addLine("Department", summary?.department);
  addLine("Recommendation", summary?.recommended_action);
  addLine("Confidence", summary?.confidence);
  addLine("Risk Score", summary?.risk_score);

  doc.save(`Complaint_${complaint.id}.pdf`);
};