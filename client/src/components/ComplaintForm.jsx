import { useSelector } from "react-redux";
import { saveComplaint } from "../services/complaintApi";

const ComplaintForm = () => {
  const complaint = useSelector((state) => state.complaint.complaint);

  console.log("Redux Complaint Data:", complaint);

  const handleSave = async () => {
    try {
      if (!complaint.customer_name) {
        alert("Please upload a complaint PDF first.");
        return;
      }

      const response = await saveComplaint(complaint);

      console.log("Saved Complaint:", response);

      alert("Complaint saved successfully!");
    } catch (error) {
      console.error("Save Error:", error);

      if (error.response) {
        console.log(error.response.data);
      }

      alert("Failed to save complaint.");
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2>Customer Complaint Form</h2>

      <br />

      <label>Complaint Source</label>
      <input
        type="text"
        value={complaint.complaint_source || ""}
        readOnly
        style={inputStyle}
      />

      <label>Customer Name</label>
      <input
        type="text"
        value={complaint.customer_name || ""}
        readOnly
        style={inputStyle}
      />

      <label>Product Name</label>
      <input
        type="text"
        value={complaint.product_name || ""}
        readOnly
        style={inputStyle}
      />

      <label>Batch Number</label>
      <input
        type="text"
        value={complaint.batch_number || ""}
        readOnly
        style={inputStyle}
      />

      <label>Complaint Type</label>
      <input
        type="text"
        value={complaint.complaint_type || ""}
        readOnly
        style={inputStyle}
      />

      <label>Description</label>
      <textarea
        rows="5"
        value={complaint.description || ""}
        readOnly
        style={inputStyle}
      />

      <label>Severity</label>
      <input
        type="text"
        value={complaint.severity || ""}
        readOnly
        style={inputStyle}
      />

      <label>Priority</label>
      <input
        type="text"
        value={complaint.priority || ""}
        readOnly
        style={inputStyle}
      />

      <button
        onClick={handleSave}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Save Complaint
      </button>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

export default ComplaintForm;