import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../api/axios";

const roleDetails = {
    student: {
        title: "Student dashboard",
        description: "Your student dashboard is ready.",
    },
    faculty: {
        title: "Faculty dashboard",
        description: "Your faculty dashboard is ready.",
    },
    admin: {
        title: "Administration dashboard",
        description: "Your administration dashboard is ready.",
    },
};

function Dashboard() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [attempt, setAttempt] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        let isCurrent = true;

        const loadUser = async () => {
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

                if (requestError.response?.status === 401 || requestError.response?.status === 403) {
                    navigate("/login", { replace: true });
                    return;
                }

                setError(
                    requestError.response?.data?.message ||
                    requestError.message ||
                    "Unable to load your dashboard. Please try again."
                );
                setLoading(false);
            }
        };

        loadUser();

        return () => {
            isCurrent = false;
        };
    }, [attempt, navigate]);

    const handleLogout = async () => {
        setError("");

        try {
            await API.post("/logout", {}, { withCredentials: true });
            navigate("/login", { replace: true });
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Logout failed. Please try again."
            );
        }
    };

    if (loading) {
        return <p className="status-message" role="status">Loading your dashboard...</p>;
    }

    if (error && !user) {
        return (
            <section className="status-panel" role="alert">
                <p>{error}</p>
                <button type="button" onClick={() => setAttempt((current) => current + 1)}>
                    Try again
                </button>
            </section>
        );
    }

    const role = String(user?.role || "").toLowerCase();
    const dashboard = roleDetails[role] || {
        title: "Your dashboard",
        description: "Your account dashboard is ready.",
    };

    return (
        <section className="dashboard-page">
            <div className="dashboard-heading">
                <div>
                    <p className="eyebrow">AUTH MANAGEMENT SYSTEM</p>
                    <h1>Welcome{user?.name ? `, ${user.name}` : ""}!</h1>
                    <p className="dashboard-subtitle">{dashboard.description}</p>
                </div>
                <button className="button" type="button" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            {error && <p className="error-message" role="alert">{error}</p>}

            <div className="dashboard-grid">
                <article className="dashboard-card profile-card">
                    <h2>Account details</h2>
                    <dl className="profile-details">
                        <div>
                            <dt>Name</dt>
                            <dd>{user?.name || "—"}</dd>
                        </div>
                        <div>
                            <dt>Email</dt>
                            <dd>{user?.email || "—"}</dd>
                        </div>
                        <div>
                            <dt>Role</dt>
                            <dd><span className="role-badge">{user?.role || "—"}</span></dd>
                        </div>
                    </dl>
                </article>
                <article className="dashboard-card role-card">
                    <span className="card-icon" aria-hidden="true">✓</span>
                    <h2>{dashboard.title}</h2>
                    <p>{dashboard.description}</p>
                </article>
            </div>
        </section>
    );
}

export default Dashboard;
