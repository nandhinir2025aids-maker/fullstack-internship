import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import API from "../api/axios";

function ProtectedRoute({ children, allowedRoles }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        let isCurrent = true;

        const checkAuthentication = async () => {
            setLoading(true);
            setError("");

            try {
                const response = await API.get("/me", { withCredentials: true });
                const authenticatedUser = response.data?.user ?? response.data;

                if (!authenticatedUser || typeof authenticatedUser !== "object") {
                    throw new Error("The server returned an invalid user response.");
                }

                if (isCurrent) {
                    setUser(authenticatedUser);
                    setLoading(false);
                }
            } catch (requestError) {
                if (!isCurrent) return;

                const status = requestError.response?.status;
                if (status === 401 || status === 403) {
                    navigate("/login", { replace: true });
                    return;
                }

                setError(
                    requestError.response?.data?.message ||
                    requestError.message ||
                    "Unable to verify your authentication. Please try again."
                );
                setLoading(false);
            }
        };

        checkAuthentication();

        return () => {
            isCurrent = false;
        };
    }, [attempt, navigate]);

    if (loading) {
        return <p className="status-message" role="status">Checking authentication...</p>;
    }

    if (error) {
        return (
            <section className="status-panel" role="alert">
                <p>{error}</p>
                <button type="button" onClick={() => setAttempt((current) => current + 1)}>
                    Try again
                </button>
            </section>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles &&
        !allowedRoles.includes(String(user.role || "").toLowerCase())
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;
