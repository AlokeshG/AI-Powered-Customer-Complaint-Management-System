import api from "./api";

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