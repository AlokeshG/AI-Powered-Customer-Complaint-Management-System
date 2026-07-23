const DashboardCards = ({ complaints = [] }) => {
  const total = complaints.length;

  const resolved = complaints.filter(
    (c) => c.status === "Resolved"
  ).length;

  const open = complaints.filter(
    (c) => c.status !== "Resolved"
  ).length;

  const highRisk = complaints.filter(
    (c) =>
      (c.risk_score ?? 0) >= 80 ||
      c.severity?.toLowerCase() === "high"
  ).length;

  const cards = [
    {
      title: "Total Complaints",
      value: total,
      color: "#2563eb",
      icon: "📋",
    },
    {
      title: "Open Complaints",
      value: open,
      color: "#f59e0b",
      icon: "📂",
    },
    {
      title: "Resolved",
      value: resolved,
      color: "#16a34a",
      icon: "✅",
    },
    {
      title: "High Risk",
      value: highRisk,
      color: "#dc2626",
      icon: "⚠️",
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "20px",
        marginBottom: "30px",
      }}
    >
      {cards.map((card) => (
        <div
          key={card.title}
          style={{
            background: card.color,
            color: "#fff",
            padding: "22px",
            borderRadius: "14px",
            boxShadow: "0 8px 18px rgba(0,0,0,0.15)",
            transition: "0.3s",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "18px",
                fontWeight: "600",
              }}
            >
              {card.title}
            </h3>

            <span
              style={{
                fontSize: "30px",
              }}
            >
              {card.icon}
            </span>
          </div>

          <h1
            style={{
              marginTop: "20px",
              fontSize: "42px",
              fontWeight: "700",
            }}
          >
            {card.value}
          </h1>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;