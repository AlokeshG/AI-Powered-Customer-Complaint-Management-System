import { useEffect, useState } from "react";
import { getAISummary } from "../services/complaintApi";
import { downloadComplaintReport } from "../utils/pdfReport";

const ViewComplaintModal = ({ complaint, onClose }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!complaint) return;

    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await getAISummary(complaint.id);
        setSummary(data);
      } catch (error) {
        console.error("AI Summary Error:", error);
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, [complaint]);

  if (!complaint) return null;

  const riskScore = summary?.risk_score || 0;

  const getRiskColor = () => {
    if (riskScore >= 80) return "#dc2626";
    if (riskScore >= 60) return "#f59e0b";
    return "#16a34a";
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          width: "750px",
          maxHeight: "90vh",
          overflowY: "auto",
          background: "#fff",
          borderRadius: "12px",
          padding: "25px",
          boxShadow: "0 5px 20px rgba(0,0,0,.3)",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>Complaint Details</h2>

        <hr />

        <p><b>ID:</b> {complaint.id}</p>
        <p><b>Complaint Source:</b> {complaint.complaint_source}</p>
        <p><b>Customer:</b> {complaint.customer_name}</p>
        <p><b>Product:</b> {complaint.product_name}</p>
        <p><b>Batch Number:</b> {complaint.batch_number}</p>
        <p><b>Complaint Type:</b> {complaint.complaint_type}</p>
        <p><b>Severity:</b> {complaint.severity}</p>
        <p><b>Priority:</b> {complaint.priority}</p>
        <p><b>Status:</b> {complaint.status}</p>

        <h4>Description</h4>

        <div
          style={{
            background: "#f9fafb",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "20px",
          }}
        >
          {complaint.description}
        </div>

        <hr />

        <h2
          style={{
            color: "#2563eb",
            marginTop: "20px",
          }}
        >
          🤖 AI Investigation Summary
        </h2>

        {loading ? (
          <p>Generating AI Summary...</p>
        ) : summary ? (
          <div
            style={{
              background: "#eff6ff",
              padding: "20px",
              borderRadius: "10px",
              marginTop: "15px",
            }}
          >
            <p>
              <strong>📝 Summary</strong><br />
              {summary.summary}
            </p>

            <p>
              <strong>⚠ Root Cause</strong><br />
              {summary.root_cause}
            </p>

            <p>
              <strong>🏢 Suggested Department</strong><br />
              {summary.department}
            </p>

            <p>
              <strong>✅ Recommended Action</strong><br />
              {summary.recommended_action}
            </p>

            <p>
              <strong>🎯 Confidence</strong><br />
              {summary.confidence}
            </p>

            {/* Risk Score */}
            <hr style={{ margin: "20px 0" }} />

            <h3>🎯 Risk Score</h3>

            <div
              style={{
                width: "100%",
                background: "#ddd",
                height: "18px",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${riskScore}%`,
                  height: "100%",
                  background: getRiskColor(),
                  transition: "0.4s",
                }}
              />
            </div>

            <p style={{ fontWeight: "bold", marginTop: "8px" }}>
              {riskScore} / 100
            </p>

            {/* Timeline */}
            <hr style={{ margin: "20px 0" }} />

            <h3>📅 Complaint Timeline</h3>

            <ul style={{ lineHeight: "2" }}>
              <li>✅ Complaint Uploaded</li>
              <li>🤖 AI Analysis Completed</li>
              <li>📌 Status: {complaint.status}</li>

              {complaint.status === "Resolved" && (
                <li>🎉 Complaint Successfully Resolved</li>
              )}

              {complaint.status === "Closed" && (
                <li>🔒 Complaint Closed</li>
              )}
            </ul>
          </div>
        ) : (
          <p>No AI summary available.</p>
        )}

        <div
          style={{
            marginTop: "25px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <button
            onClick={() =>
              downloadComplaintReport(complaint, {
                ...summary,
                risk_score: riskScore,
              })
            }
            style={{
              background: "#16a34a",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            📄 Download PDF Report
          </button>

          <button
            onClick={onClose}
            style={{
              background: "#2563eb",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewComplaintModal;