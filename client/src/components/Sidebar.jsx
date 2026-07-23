import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaClipboardList,
  FaChartPie,
  FaCog,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div
      style={{
        width: "250px",
        height: "100vh",
        background: "#1e3a8a",
        color: "#fff",
        position: "fixed",
        left: 0,
        top: 0,
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        AI Complaint System
      </h2>

      <NavLink
        to="/"
        style={linkStyle}
      >
        <FaHome /> Dashboard
      </NavLink>

      <NavLink
        to="/complaints"
        style={linkStyle}
      >
        <FaClipboardList /> Complaints
      </NavLink>

      <NavLink
        to="/analytics"
        style={linkStyle}
      >
        <FaChartPie /> Analytics
      </NavLink>

      <NavLink
        to="/settings"
        style={linkStyle}
      >
        <FaCog /> Settings
      </NavLink>
    </div>
  );
};

const linkStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "14px",
  color: "#fff",
  textDecoration: "none",
  marginBottom: "10px",
  borderRadius: "8px",
};

export default Sidebar;