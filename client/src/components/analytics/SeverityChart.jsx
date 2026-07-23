import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const SeverityChart = ({ complaints = [] }) => {
  const data = [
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

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
        marginBottom: "25px",
      }}
    >
      <h3 style={{ marginBottom: "20px" }}>
        Severity Distribution
      </h3>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis allowDecimals={false} />

          <Tooltip />

          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SeverityChart;