import api from "./api";

// ======================================
// Get All Complaints (Search + Filters)
// ======================================
export const getComplaints = async (
  search = "",
  severity = "",
  priority = "",
  status = ""
) => {
  const response = await api.get("/complaints", {
    params: {
      search,
      severity,
      priority,
      status,
    },
  });

  return response.data;
};

// ======================================
// Get Single Complaint
// ======================================
export const getComplaint = async (id) => {
  const response = await api.get(`/complaints/${id}`);
  return response.data;
};

// ======================================
// Save Complaint
// ======================================
export const saveComplaint = async (complaintData) => {
  const response = await api.post("/complaints", complaintData);
  return response.data;
};

// ======================================
// Update Complaint Status
// ======================================
export const updateComplaintStatus = async (id, status) => {
  const response = await api.put(
    `/complaints/${id}/status`,
    null,
    {
      params: {
        status,
      },
    }
  );

  return response.data;
};

// ======================================
// AI Investigation Summary
// ======================================
export const getAISummary = async (id) => {
  const response = await api.get(`/complaints/${id}/summary`);
  return response.data;
};

// ======================================
// Delete Complaint
// ======================================
export const deleteComplaint = async (id) => {
  const response = await api.delete(`/complaints/${id}`);
  return response.data;
};