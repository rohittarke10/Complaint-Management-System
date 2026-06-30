import api from "../api/api";

// Get all complaints
export const getComplaints = async () => {
    const response = await api.get("/complaints");
    return response.data;
};

// Create a complaint
export const createComplaint = async (data) => {
    const response = await api.post("/complaints", data);
    return response.data;
};

// Assign complaint to a worker
export const assignComplaint = (id, workerId) => {
    return api.patch(`/complaints/${id}/assign`, {
        workerId
    });
};

// Update complaint status
export const updateStatus = (id, status) => {
    return api.patch(`/complaints/${id}/status`, {
        status
    });
};

// Get all workers
export const getWorkers = async () => {
    const response = await api.get("/workers");
    return response.data;
};

export const deleteComplaint = (id) => {
    return api.delete(`/complaints/${id}`);
};