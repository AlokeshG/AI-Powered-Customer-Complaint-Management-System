import { useEffect, useState } from "react";

const statuses = [
  "New",
  "Under Review",
  "Investigation",
  "Resolved",
  "Closed",
];

const UpdateStatusModal = ({
  complaint,
  isOpen,
  onClose,
  onSave,
}) => {
  const [status, setStatus] = useState("New");

  useEffect(() => {
    if (complaint) {
      setStatus(complaint.status || "New");
    }
  }, [complaint]);

  if (!isOpen || !complaint) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "10px",
          width: "400px",
        }}
      >
        <h2>Update Complaint Status</h2>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          {statuses.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
          }}
        >
          <button onClick={onClose}>
            Cancel
          </button>

          <button
            onClick={() => onSave(status)}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateStatusModal;