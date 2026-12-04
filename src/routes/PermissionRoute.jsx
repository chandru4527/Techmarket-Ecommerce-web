import React from "react";
import { Navigate, Outlet } from "react-router-dom";

// hooks
import { useCurrentUser } from "../hooks/useAuth";

// components
import Loader from "../components/Loader";

const PermissionRoute = ({ permission }) => {
    const { data: user, isLoading } = useCurrentUser();

    if (isLoading) return <Loader variant="bars" fullscreen />;

    if (!user) return <Navigate to="/login" replace />;

    if (user.role === "admin") return <Outlet />;

    if (
        user.role === "sub-admin" &&
        user.permissions?.includes(permission)
    ) {
        return <Outlet />;
    }

    return <Navigate to="/admin" replace />;
};

export default PermissionRoute;