import api from "../api/api";

export const getDashboardStats = () => {
    return api.get("/complaints/dashboard/stats");
};