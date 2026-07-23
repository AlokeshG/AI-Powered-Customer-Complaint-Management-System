import React from "react";

const AIInsights = ({ complaints = [] }) => {
  const total = complaints.length;

  const avgRisk =
    total > 0
      ? Math.round(
          complaints.reduce(
            (sum, c) => sum + (Number(c.risk_score) || 0),
            0
          ) / total
        )
      : 0;

  const highRisk = complaints.filter(
    (c) => (Number(c.risk_score) || 0) >= 80
  ).length;

  // Most Common Complaint Type
  const complaintCount = {};
  complaints.forEach((c) => {
    const key = c.complaint_type || "Unknown";
    complaintCount[key] = (complaintCount[key] || 0) + 1;
  });

  const mostCommonComplaint =
    Object.keys(complaintCount).length > 0
      ? Object.entries(complaintCount).sort(
          (a, b) => b[1] - a[1]
        )[0][0]
      : "N/A";

  // Most Affected Department
  const departmentCount = {};
  complaints.forEach((c) => {
    const key = c.department || "Unknown";
    departmentCount[key] = (departmentCount[key] || 0) + 1;
  });

  const mostAffectedDepartment =
    Object.keys(departmentCount).length > 0
      ? Object.entries(departmentCount).sort(
          (a, b) => b[1] - a[1]
        )[0][0]
      : "N/A";

  // Resolution Rate
  const resolved = complaints.filter(
    (c) => c.status?.toLowerCase() === "resolved"
  ).length;

  const resolutionRate =
    total > 0 ? Math.round((resolved / total) * 100) : 0;

  const cardStyle = {
    background: "#fff",
    borderRadius: "12px",
    padding: "18px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  };

  const valueStyle = {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#2563eb",
  };

  return (
    <div
      style={{
        marginTop: "30px",
        marginBottom: "30px",
      }}
    >
      <h2
        style={{
          marginBottom: "20px",
          color: "#1f2937",
        }}
      >
        🤖 AI Insights
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div style={cardStyle}>
          <div>
            <h4>📊 Average Risk Score</h4>
            <p>Across all complaints</p>
          </div>

          <div style={valueStyle}>{avgRisk}</div>
        </div>

        <div style={cardStyle}>
          <div>
            <h4>⚠ High Risk</h4>
            <p>Risk score ≥ 80</p>
          </div>

          <div style={valueStyle}>{highRisk}</div>
        </div>

        <div style={cardStyle}>
          <div>
            <h4>🔥 Most Common Complaint</h4>
            <p>Highest occurrence</p>
          </div>

          <div style={valueStyle}>{mostCommonComplaint}</div>
        </div>

        <div style={cardStyle}>
          <div>
            <h4>🏢 Top Department</h4>
            <p>Most affected</p>
          </div>

          <div style={valueStyle}>{mostAffectedDepartment}</div>
        </div>

        <div style={cardStyle}>
          <div>
            <h4>✅ Resolution Rate</h4>
            <p>Resolved complaints</p>
          </div>

          <div style={valueStyle}>{resolutionRate}%</div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;