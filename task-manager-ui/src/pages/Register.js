import { useEffect, useState } from "react";
import "./css/Register.css"
import { Link } from "react-router-dom"

export default function Register() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle");
  const [loading, setLoading] = useState(false);

  const addUser = async () => {

    setError("");
    if (!username?.trim() || !password?.trim())
    {
      setError("Username and password required!");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password
        }),
      });

      if(response.status === 409) {
         setError("Username already exist!");
         return;
      }

      if (!response.ok) {
        throw new Error("Failed to register user");
      }

      setPassword("");
      setUserName("");
      setStatus("success");
    } catch (err) {
      setError("Failed to register user");
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-register">

      {status === "success" ? (
        <>
          <h1> Succesfully Registered</h1>
          <Link
            className="login-link"
            to="/">
            Back to Login
          </Link>
        </>
      )
        : status === "error" ? (
          <>
            <h1>Failed to register user</h1>
            <div className="register-failed-btn">
              <button onClick={() => setStatus("idle")}>
                Try Again
              </button>
            </div>
          </>
        ) : (
          <>
            <h1> Register Page</h1>
            <div className="input-credentials-register">
              <span>Create Username:</span>
              <input
                className="register-input"
                value={username}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>
            <div className="input-credentials-register">
              <span>Create Password:</span>
              <input
                className="register-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="register-btn-container">
              <button
                className="register-btn"
                onClick={addUser}
              >
                Submit
              </button>
            </div>
            <div className="loading-text">
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            </div>
          </>
        )}
    </div>
  );
}