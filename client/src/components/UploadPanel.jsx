import { useState } from "react";
import { useDispatch } from "react-redux";
import api from "../services/api";
import { setComplaint } from "../redux/complaintSlice";

const UploadPanel = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const uploadComplaint = async () => {
    if (!file) {
      alert("Please select a PDF");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await api.post("/upload/", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("========== BACKEND RESPONSE ==========");
      console.log(response.data);

      if (response.data && response.data.ai_result) {
        console.log("========== AI RESULT ==========");
        console.log(response.data.ai_result);

        dispatch(setComplaint(response.data.ai_result));

        console.log("Complaint data dispatched to Redux.");
        alert("Complaint extracted successfully.");
      } else {
        console.error("ai_result not found in response.");
        alert("AI could not extract complaint details.");
      }
    } catch (err) {
      console.error("Upload Error:", err);

      if (err.response) {
        console.error("Backend Error:", err.response.data);
      }

      alert("Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3>Upload Complaint PDF</h3>

      <input
        type="file"
        accept=".pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br />
      <br />

      <button
        onClick={uploadComplaint}
        disabled={loading}
        style={{
          padding: "10px 20px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Uploading..." : "Upload Complaint"}
      </button>
    </div>
  );
};

export default UploadPanel;