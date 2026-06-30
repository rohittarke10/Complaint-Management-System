import { Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Complaints from "../pages/Complaints";
import CreateComplaint from "../pages/CreateComplaint";
import WorkerDashboard from "../pages/WorkerDashboard";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<Navigate to="/login" />} />

            <Route
                path="/login"
                element={<Login />}
            />

          <Route
    path="/dashboard"
    element={
        <ProtectedRoute role="ADMIN">
            <Dashboard />
        </ProtectedRoute>
    }
/>

           <Route
    path="/complaints"
    element={
        <ProtectedRoute role="ADMIN">
            <Complaints />
        </ProtectedRoute>
    }
/>

           <Route
    path="/create-complaint"
    element={
        <ProtectedRoute role="ADMIN">
            <CreateComplaint />
        </ProtectedRoute>
    }
/>

           <Route
    path="/worker-dashboard"
    element={
        <ProtectedRoute role="WORKER">
            <WorkerDashboard />
        </ProtectedRoute>
    }
/>

        </Routes>
    );
}

export default AppRoutes;