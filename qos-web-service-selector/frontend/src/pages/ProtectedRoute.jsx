import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
    const token = sessionStorage.getItem("token");
    const isGuest = sessionStorage.getItem("guest") === "true";

    if (!token && !isGuest) {
        return <Navigate to="/auth" replace />;
    }

    return children;
}

export default ProtectedRoute;