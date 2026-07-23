import { useState } from "react";
import ViewComplaintModal from "./ViewComplaintModal";
import UpdateStatusModal from "./UpdateStatusModal";

const ComplaintTable = ({
  complaints,
  onDelete,
  onUpdateStatus,
}) => {
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [statusComplaint, setStatusComplaint] = useState(null);

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case "high":
        return "#ef4444";
      case "medium":
        return "#f59e0b";
      case "low":
        return "#22c55e";
      default:
        return "#6b7280";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "critical":
      case "urgent":
        return "#dc2626";
      case "high":
        return "#f97316";
      case "medium":
        return "#eab308";
      case "low":
        return "#22c55e";
      default:
        return "#6b7280";
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "new":
        return "#facc15";
      case "under review":
        return "#3b82f6";
      case "investigation":
        return "#8b5cf6";
      case "resolved":
        return "#22c55e";
      case "closed":
        return "#6b7280";
      default:
        return "#9ca3af";
    }
  };

  return (
    <>
      <div
        style={{
          marginTop: "20px",
          background: "#fff",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead
            style={{
              background: "#2563eb",
              color: "#fff",
            }}
          >
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Customer</th>
              <th style={thStyle}>Product</th>
              <th style={thStyle}>Severity</th>
              <th style={thStyle}>Priority</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Complaint Type</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {complaints.map((item, index) => (
              <tr
                key={item.id}
                style={{
                  background: index % 2 === 0 ? "#ffffff" : "#f9fafb",
                  transition: "0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#e0f2fe";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    index % 2 === 0 ? "#ffffff" : "#f9fafb";
                }}
              >
                <td style={tdStyle}>{item.id}</td>

                <td style={tdStyle}>{item.customer_name}</td>

                <td style={tdStyle}>{item.product_name}</td>

                <td style={tdStyle}>
                  <span
                    style={{
                      background: getSeverityColor(item.severity),
                      color: "#fff",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.severity}
                  </span>
                </td>

                <td style={tdStyle}>
                  <span
                    style={{
                      background: getPriorityColor(item.priority),
                      color: "#fff",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.priority}
                  </span>
                </td>

                <td style={tdStyle}>
                  <span
                    style={{
                      background: getStatusColor(item.status),
                      color: "#fff",
                      padding: "5px 12px",
                      borderRadius: "20px",
                      fontSize: "13px",
                      fontWeight: "bold",
                    }}
                  >
                    {item.status}
                  </span>
                </td>

                <td style={tdStyle}>{item.complaint_type}</td>

                <td style={tdStyle}>
                  <button
                    style={viewBtn}
                    onClick={() => setSelectedComplaint(item)}
                  >
                    👁 View
                  </button>

                  <button
                    style={updateBtn}
                    onClick={() => setStatusComplaint(item)}
                  >
                    ✏ Update
                  </button>

                  <button
                    style={deleteBtn}
                    onClick={() => onDelete(item.id)}
                  >
                    🗑 Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ViewComplaintModal
        complaint={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
      />

      <UpdateStatusModal
        complaint={statusComplaint}
        isOpen={!!statusComplaint}
        onClose={() => setStatusComplaint(null)}
        onSave={(status) => {
          onUpdateStatus(statusComplaint.id, status);
          setStatusComplaint(null);
        }}
      />
    </>
  );
};

const thStyle = {
  padding: "15px",
  textAlign: "left",
  fontSize: "15px",
};

const tdStyle = {
  padding: "15px",
  borderBottom: "1px solid #e5e7eb",
};

const viewBtn = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "8px",
};

const updateBtn = {
  background: "#f59e0b",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  marginRight: "8px",
};

const deleteBtn = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "8px 12px",
  borderRadius: "6px",
  cursor: "pointer",
};

export default ComplaintTable;