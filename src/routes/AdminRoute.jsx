import { Navigate, Outlet } from "react-router-dom";

// component
import Loader from "../components/Loader";

// hook
import { useCurrentUser } from "../hooks/useAuth";

const AdminRoute = () => {
    const { data: user, isLoading } = useCurrentUser();

    if (isLoading) {
        return <Loader variant="bars" text="Loading..." fullscreen />;
    }

    // Not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Logged in but not admin or sub-admin
    if (user.role !== "admin" && user.role !== "sub-admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default AdminRoute;