import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import ComplaintTable from "../components/ComplaintTable";
import ComplaintDetailsModal from "../components/ComplaintDetailsModal";
import {
  getComplaints,
  deleteComplaint,
  updateComplaintStatus,
} from "../services/complaintApi";

const Complaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  // Search & Filters
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    fetchComplaints();
  }, [search, severityFilter, priorityFilter, statusFilter]);

  const fetchComplaints = async () => {
    try {
      setLoading(true);

      const data = await getComplaints(
        search,
        severityFilter,
        priorityFilter,
        statusFilter
      );

      setComplaints(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;

    await deleteComplaint(id);

    fetchComplaints();
  };

  const handleUpdateStatus = async (id, status) => {
    await updateComplaintStatus(id, status);

    fetchComplaints();
  };

  return (
    <Layout>
      <h1 style={{ marginBottom: 8 }}>Complaint Management</h1>

      <p style={{ color: "#6b7280", marginBottom: 25 }}>
        View, search and manage all customer complaints.
      </p>

      {/* Search & Filters */}

      <div
        style={{
          display: "flex",
          gap: 15,
          marginBottom: 25,
          flexWrap: "wrap",
        }}
      >
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
        >
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option>All</option>
          <option>Critical</option>
          <option>Urgent</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All</option>
          <option>New</option>
          <option>Open</option>
          <option>Investigating</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>

        <button onClick={fetchComplaints}>
          Refresh
        </button>
      </div>

      {loading ? (
        <h3>Loading...</h3>
      ) : (
        <>
          <ComplaintTable
            complaints={complaints}
            onDelete={handleDelete}
            onUpdateStatus={handleUpdateStatus}
            onView={setSelectedComplaint}
          />

          <ComplaintDetailsModal
            complaint={selectedComplaint}
            onClose={() => setSelectedComplaint(null)}
          />
        </>
      )}
    </Layout>
  );
};

export default Complaints;