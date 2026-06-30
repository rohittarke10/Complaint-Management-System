import api from "../api/api";

export const getAssignedComplaints = async () => {

    const res = await api.get("/complaints");

    return res.data;

};

export const updateComplaintStatus = (id, status, remarks) => {
    return api.patch(`/complaints/${id}/status`, {
        status,
        remarks
    });
};