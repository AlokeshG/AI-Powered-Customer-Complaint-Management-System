import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  complaint: {
    complaint_source: "",
    customer_name: "",
    product_name: "",
    product_strength: "",
    batch_number: "",
    manufacturing_date: "",
    expiry_date: "",
    quantity_affected: "",
    complaint_type: "",
    complaint_date: "",
    description: "",
    severity: "",
    priority: "",
  },
};

const complaintSlice = createSlice({
  name: "complaint",
  initialState,
  reducers: {
    updateField: (state, action) => {
      const { field, value } = action.payload;
      state.complaint[field] = value;
    },

    setComplaint: (state, action) => {
      state.complaint = {
        ...state.complaint,
        ...action.payload,
      };
    },

    resetComplaint: (state) => {
      state.complaint = { ...initialState.complaint };
    },
  },
});

export const {
  updateField,
  setComplaint,
  resetComplaint,
} = complaintSlice.actions;

export default complaintSlice.reducer;