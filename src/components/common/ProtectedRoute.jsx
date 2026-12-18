import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

export default function ProtectedRoute({ allowedRole }) {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRole && user?.role !== allowedRole) {
        return <Navigate
            to={user?.role === "ORGANIZER" ? "/organizer/dashboard" : "/user/dashboard"}
            replace
        />;
    }

    return <Outlet />;
}


