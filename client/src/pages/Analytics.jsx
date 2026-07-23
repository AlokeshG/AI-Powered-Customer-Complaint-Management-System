import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { getComplaints } from "../services/complaintApi";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const COLORS = ["#ef4444", "#f59e0b", "#22c55e"];

const Analytics = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getComplaints();
      setComplaints(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setComplaints([]);
    }
  };

  const severityData = [
    {
      name: "High",
      value: complaints.filter(
        (c) => c.severity?.toLowerCase() === "high"
      ).length,
    },
    {
      name: "Medium",
      value: complaints.filter(
        (c) => c.severity?.toLowerCase() === "medium"
      ).length,
    },
    {
      name: "Low",
      value: complaints.filter(
        (c) => c.severity?.toLowerCase() === "low"
      ).length,
    },
  ];

  const priorityData = [
    {
      priority: "Urgent",
      count: complaints.filter(
        (c) => c.priority?.toLowerCase() === "urgent"
      ).length,
    },
    {
      priority: "High",
      count: complaints.filter(
        (c) => c.priority?.toLowerCase() === "high"
      ).length,
    },
    {
      priority: "Medium",
      count: complaints.filter(
        (c) => c.priority?.toLowerCase() === "medium"
      ).length,
    },
    {
      priority: "Low",
      count: complaints.filter(
        (c) => c.priority?.toLowerCase() === "low"
      ).length,
    },
  ];

  return (
    <Layout>
      <h1
        style={{
          color: "#1f2937",
          marginBottom: "8px",
        }}
      >
        Analytics Dashboard
      </h1>

      <p
        style={{
          color: "#6b7280",
          marginBottom: "30px",
        }}
      >
        View complaint statistics and trends.
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <Card title="Total Complaints" value={complaints.length} />
        <Card title="High Severity" value={severityData[0].value} />
        <Card title="Medium Severity" value={severityData[1].value} />
        <Card title="Low Severity" value={severityData[2].value} />
      </div>

      <div
        style={{
          display: "flex",
          gap: "30px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: "420px",
            height: "380px",
            background: "#fff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Complaints by Severity</h3>

          <ResponsiveContainer width="100%" height="90%">
            <PieChart>
              <Pie
                data={severityData}
                dataKey="value"
                outerRadius={120}
                label
              >
                {severityData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index]}
                  />
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div
          style={{
            flex: 1,
            minWidth: "420px",
            height: "380px",
            background: "#fff",
            borderRadius: "12px",
            padding: "20px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
          }}
        >
          <h3>Priority Distribution</h3>

          <ResponsiveContainer width="100%" height="90%">
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="priority" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Layout>
  );
};

const Card = ({ title, value }) => (
  <div
    style={{
      background: "#fff",
      width: "220px",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    }}
  >
    <h3
      style={{
        marginBottom: "10px",
        color: "#4b5563",
      }}
    >
      {title}
    </h3>

    <h1
      style={{
        color: "#2563eb",
        margin: 0,
      }}
    >
      {value}
    </h1>
  </div>
);

export default Analytics;