import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children, role }) {

    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {

        if (user.role === "ADMIN") {
            return <Navigate to="/dashboard" replace />;
        }

        return <Navigate to="/worker-dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;