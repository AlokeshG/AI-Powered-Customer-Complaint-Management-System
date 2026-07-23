import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

export const exportPDF = (complaints) => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("AI Complaint Report", 14, 18);

  const rows = complaints.map((c) => [
    c.customer_name,
    c.product_name,
    c.complaint_type,
    c.severity,
    c.priority,
    c.risk_score,
    c.status,
  ]);

  autoTable(doc, {
    startY: 28,
    head: [[
      "Customer",
      "Product",
      "Type",
      "Severity",
      "Priority",
      "Risk",
      "Status",
    ]],
    body: rows,
  });

  doc.save("Complaint_Report.pdf");
};

export const exportExcel = (complaints) => {
  const data = complaints.map((c) => ({
    Customer: c.customer_name,
    Product: c.product_name,
    Batch: c.batch_number,
    Complaint: c.complaint_type,
    Severity: c.severity,
    Priority: c.priority,
    Risk: c.risk_score,
    Department: c.department,
    Status: c.status,
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Complaints"
  );

  XLSX.writeFile(workbook, "Complaint_Report.xlsx");
};