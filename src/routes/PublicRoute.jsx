import { Navigate, Outlet } from "react-router-dom";

// component
import Loader from "../components/Loader";

// hook
import { useCurrentUser } from "../hooks/useAuth";

const PublicRoute = () => {
    const { data: user, isLoading } = useCurrentUser();

    if (isLoading) {
        return <Loader variant="bars" text="Loading..." fullscreen />;
    }

    // Already logged in
    if (user) {
        // Admin or Sub-admin
        if (user.role === "admin" || user.role === "sub-admin") {
            return <Navigate to="/admin" replace />;
        }

        // Normal user
        return <Navigate to="/" replace />;
    }

    // Not logged in
    return <Outlet />;
};

export default PublicRoute;