import "./css/Login.css";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom"

export default function Login() {

    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setError("");
            setLoading(true);
            const res = await fetch("http://localhost:5000/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.user.username);
                navigate("/tasks");
            } else {
                setError("Login failed");
            }

        } catch (err) {
            setError("Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-login">
            <h1 >Login Page</h1>

            <div className="input-credentials">
                <span>Username:</span>
                <input
                    className="login-input"
                    value={username}
                    onChange={(e) => setUserName(e.target.value)}
                />
            </div>
            <div className="input-credentials">
                <span>Password:</span>
                <input
                    type="password"
                    className="login-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>
            <div className="login-btn-container">
                <button
                    className="login-btn"
                    onClick={handleLogin}
                >
                    Login
                </button>
            </div>
            <div className="loading-failed-login">
                {loading && <p>Loading...</p>}
                {error && <p style={{ color: "red" }}>{error}</p>}
            </div>
            <div className="register-container">
                <span>Don't have an account?</span>
                <Link
                    className="register-link"
                    to="/register">
                    Register here
                </Link>

            </div>
        </div>
    );
}