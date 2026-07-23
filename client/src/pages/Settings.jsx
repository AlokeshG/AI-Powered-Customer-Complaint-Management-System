import { useState } from "react";
import Layout from "../components/Layout";

const Settings = () => {
  const [settings, setSettings] = useState({
    companyName: "AI Complaint System",
    adminName: "Admin",
    email: "admin@example.com",
    notifications: true,
    darkMode: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = () => {
    alert("Settings saved successfully!");
  };

  return (
    <Layout>
      <h1
        style={{
          color: "#1f2937",
          marginBottom: "10px",
        }}
      >
        Settings
      </h1>

      <p
        style={{
          color: "#6b7280",
          marginBottom: "30px",
        }}
      >
        Manage application preferences.
      </p>

      <div
        style={{
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          maxWidth: "700px",
          boxShadow: "0 2px 10px rgba(0,0,0,.08)",
        }}
      >
        <label>Company Name</label>

        <input
          type="text"
          name="companyName"
          value={settings.companyName}
          onChange={handleChange}
          style={inputStyle}
        />

        <label>Administrator Name</label>

        <input
          type="text"
          name="adminName"
          value={settings.adminName}
          onChange={handleChange}
          style={inputStyle}
        />

        <label>Email</label>

        <input
          type="email"
          name="email"
          value={settings.email}
          onChange={handleChange}
          style={inputStyle}
        />

        <div style={{ marginTop: "20px" }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
            />

            Enable Notifications
          </label>
        </div>

        <div style={{ marginTop: "15px" }}>
          <label
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <input
              type="checkbox"
              name="darkMode"
              checked={settings.darkMode}
              onChange={handleChange}
            />

            Dark Mode (Demo)
          </label>
        </div>

        <button
          onClick={handleSave}
          style={{
            marginTop: "30px",
            padding: "12px 25px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Save Settings
        </button>
      </div>
    </Layout>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "20px",
  borderRadius: "8px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
};

export default Settings;