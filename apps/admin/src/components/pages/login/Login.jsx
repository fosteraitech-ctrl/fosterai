import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import config from "../../../services/apiConfig";
import { isAuthenticated, setSession } from "../../../services/authToken";
import { logo } from "../../imagepath";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const res = await fetch(`${config.apiBaseUrl}/admin/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result?.message || "Login failed");
      }
      setSession(result.token, result.admin);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-wrapper" style={{ minHeight: "100vh", background: "#f5f8fc" }}>
      <div className="loginbox">
        <div className="login-right">
          <div className="login-right-wrap">
            <img src={logo} alt="FosterAI Technologies" style={{ height: 56, marginBottom: 24 }} />
            <h2>Admin Sign In</h2>
            <form onSubmit={onSubmit}>
              <div className="form-group">
                <label>Username</label>
                <input
                  className="form-control"
                  type="text"
                  autoFocus
                  value={form.username}
                  onChange={(e) => setForm((s) => ({ ...s, username: e.target.value }))}
                  required
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  className="form-control"
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((s) => ({ ...s, password: e.target.value }))}
                  required
                />
              </div>
              {error && <p className="text-danger mb-3">{error}</p>}
              <button type="submit" className="btn btn-primary w-100" disabled={isSubmitting}>
                {isSubmitting ? "Signing in..." : "Sign In"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
