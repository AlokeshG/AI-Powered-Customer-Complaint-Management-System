const ComplaintDetailsModal = ({ complaint, onClose }) => {
  if (!complaint) return null;

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  };

  const modalStyle = {
    background: "#fff",
    width: "90%",
    maxWidth: "850px",
    maxHeight: "90vh",
    overflowY: "auto",
    borderRadius: "12px",
    padding: "25px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
  };

  const titleStyle = {
    color: "#2563eb",
    marginBottom: "20px",
  };

  const sectionStyle = {
    marginBottom: "20px",
    padding: "15px",
    background: "#f9fafb",
    borderRadius: "8px",
  };

  const rowStyle = {
    display: "grid",
    gridTemplateColumns: "180px 1fr",
    marginBottom: "10px",
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2 style={titleStyle}>📋 Complaint Details</h2>

          <button
            onClick={onClose}
            style={{
              background: "#dc2626",
              color: "#fff",
              border: "none",
              padding: "8px 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            ✖ Close
          </button>
        </div>

        <div style={sectionStyle}>
          <h3>Customer Information</h3>

          <div style={rowStyle}>
            <strong>Customer</strong>
            <span>{complaint.customer_name}</span>
          </div>

          <div style={rowStyle}>
            <strong>Product</strong>
            <span>{complaint.product_name}</span>
          </div>

          <div style={rowStyle}>
            <strong>Batch Number</strong>
            <span>{complaint.batch_number}</span>
          </div>

          <div style={rowStyle}>
            <strong>Complaint Type</strong>
            <span>{complaint.complaint_type}</span>
          </div>

          <div style={rowStyle}>
            <strong>Severity</strong>
            <span>{complaint.severity}</span>
          </div>

          <div style={rowStyle}>
            <strong>Priority</strong>
            <span>{complaint.priority}</span>
          </div>

          <div style={rowStyle}>
            <strong>Status</strong>
            <span>{complaint.status}</span>
          </div>

          <div style={rowStyle}>
            <strong>Risk Score</strong>
            <span>{complaint.risk_score}</span>
          </div>

          <div style={rowStyle}>
            <strong>Department</strong>
            <span>{complaint.department}</span>
          </div>
        </div>

        <div style={sectionStyle}>
          <h3>Description</h3>

          <p>{complaint.description}</p>
        </div>

        <div style={sectionStyle}>
          <h3>🤖 AI Summary</h3>

          <p>{complaint.summary}</p>
        </div>

        <div style={sectionStyle}>
          <h3>🔍 Root Cause</h3>

          <p>{complaint.root_cause}</p>
        </div>

        <div style={sectionStyle}>
          <h3>💡 Recommendation</h3>

          <p>{complaint.recommendation}</p>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDetailsModal;