import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ComplaintForm from "../components/ComplaintForm";
import UploadPanel from "../components/UploadPanel";
import DashboardCards from "../components/DashboardCards";
import SeverityChart from "../components/analytics/SeverityChart";
import ComplaintTypeChart from "../components/analytics/ComplaintTypeChart";
import StatusChart from "../components/analytics/StatusChart";
import AIInsights from "../components/analytics/AIInsights";
import ExportButtons from "../components/ExportButtons";
import { getComplaints } from "../services/complaintApi";

const Dashboard = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    try {
      const data = await getComplaints();
      setComplaints(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to load complaints:", error);
    }
  };

  return (
    <Layout>
      {/* Header */}
      <div style={{ marginBottom: "25px" }}>
        <h1
          style={{
            color: "#1f2937",
            marginBottom: "8px",
            fontSize: "32px",
          }}
        >
          🤖 AI Complaint Management Dashboard
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "16px",
          }}
        >
          Upload complaint PDFs, manage customer complaints, monitor AI
          investigation results, and track complaint resolution in one place.
        </p>
      </div>

      {/* Dashboard Cards */}
      <DashboardCards complaints={complaints} />

      {/* Analytics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
          gap: "20px",
          marginTop: "25px",
          marginBottom: "30px",
        }}
      >
        <SeverityChart complaints={complaints} />
        <ComplaintTypeChart complaints={complaints} />
        <StatusChart complaints={complaints} />
      </div>

      {/* AI Insights */}
      <AIInsights complaints={complaints} />

      {/* Export Buttons */}
      <ExportButtons complaints={complaints} />

      {/* Complaint Form & Upload */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "20px",
          alignItems: "start",
          marginTop: "30px",
        }}
      >
        <ComplaintForm />
        <UploadPanel />
      </div>

      {/* AI Workflow */}
      <div
        style={{
          marginTop: "30px",
          background: "#fff",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2
          style={{
            color: "#2563eb",
            marginBottom: "20px",
          }}
        >
          🤖 AI Workflow
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "15px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              padding: "20px",
              background: "#eff6ff",
              borderRadius: "12px",
            }}
          >
            <div style={{ fontSize: "40px" }}>📄</div>
            <h4>Upload PDF</h4>
            <p>Customer uploads complaint document</p>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#ecfeff",
              borderRadius: "12px",
            }}
          >
            <div style={{ fontSize: "40px" }}>🤖</div>
            <h4>AI Extraction</h4>
            <p>Groq AI extracts complaint details</p>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#fef9c3",
              borderRadius: "12px",
            }}
          >
            <div style={{ fontSize: "40px" }}>🧠</div>
            <h4>LangGraph Analysis</h4>
            <p>Generate summary and root cause</p>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#dcfce7",
              borderRadius: "12px",
            }}
          >
            <div style={{ fontSize: "40px" }}>📊</div>
            <h4>Risk Score</h4>
            <p>AI calculates complaint risk level</p>
          </div>

          <div
            style={{
              padding: "20px",
              background: "#f3e8ff",
              borderRadius: "12px",
            }}
          >
            <div style={{ fontSize: "40px" }}>📋</div>
            <h4>Complaint Management</h4>
            <p>Track status and resolve complaints</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;