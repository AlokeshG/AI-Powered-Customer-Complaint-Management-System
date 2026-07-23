import { exportPDF, exportExcel } from "../utils/exportReports";

const ExportButtons = ({ complaints }) => {
  return (
    <div
      style={{
        display: "flex",
        gap: "15px",
        margin: "20px 0",
      }}
    >
      <button
        onClick={() => exportPDF(complaints)}
        style={{
          padding: "12px 18px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        📄 Export PDF
      </button>

      <button
        onClick={() => exportExcel(complaints)}
        style={{
          padding: "12px 18px",
          background: "#16a34a",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        📊 Export Excel
      </button>
    </div>
  );
};

export default ExportButtons;