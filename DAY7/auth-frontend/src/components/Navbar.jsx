import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../api/axios";

function Navbar() {
    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogout = async () => {
        setLoggingOut(true);
        setError("");

        try {
            await API.post("/logout", {}, { withCredentials: true });
            navigate("/login", { replace: true });
        } catch (requestError) {
            setError(
                requestError.response?.data?.message ||
                "Logout failed. Please try again."
            );
        } finally {
            setLoggingOut(false);
        }
    };

    return (
        <header className="site-header">
            <nav className="navbar" aria-label="Main navigation">
                <Link className="brand" to="/">Auth Management System</Link>
                <div className="nav-actions">
                    <Link to="/">Home</Link>
                    <Link to="/dashboard">Dashboard</Link>
                    <button
                        className="button button-outline"
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                    >
                        {loggingOut ? "Logging out..." : "Logout"}
                    </button>
                </div>
            </nav>
            {error && <p className="navbar-error" role="alert">{error}</p>}
        </header>
    );
}

export default Navbar;
