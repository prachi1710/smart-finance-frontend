import { useState } from "react";
import API from "../api";
import "../styles/auth.css";

export default function Login({ onLogin, goToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const params = new URLSearchParams();
      params.append("username", email);
      params.append("password", password);

      const res = await API.post("/login", params, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      onLogin(res.data.user_id);
    } catch (err) {
      console.error(err);
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        {/* App Header */}
        <h1 className="app-title">💰 Smart Finance Tracker</h1>
        <p className="app-tagline">
          Track expenses, monitor moods, and improve financial habits
        </p>

        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="auth-switch">
          Don't have an account? 
          <span onClick={goToRegister}> Register</span>
        </p>

      </div>
    </div>
  );
}