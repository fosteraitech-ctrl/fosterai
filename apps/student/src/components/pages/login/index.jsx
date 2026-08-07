import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login02, loginicon01, loginicon02, loginicon03, loginlogo } from "../../imagepath";
import FeatherIcon from "feather-icons-react";
import config from "../../../services/apiConfig";

const Login = () => {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("userInfo")) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const togglePasswordVisibility = () => {
    setPasswordVisible((current) => !current);
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`${config.apiBaseUrl}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier,
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }

      localStorage.setItem("userInfo", JSON.stringify(result.trainee));
      localStorage.setItem("traineeId", result.trainee._id);

      if (result.trainee.mustChangePassword) {
        navigate("/patient-settings", { replace: true });
        return;
      }

      navigate("/", { replace: true });
    } catch (error) {
      setErrorMessage(error.message || "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="main-wrapper login-body">
      <div className="container-fluid px-0">
        <div className="row">
          <div className="col-lg-6 login-wrap">
            <div className="login-sec">
              <div className="log-img">
                <img className="img-fluid" src={login02} alt="#" />
              </div>
            </div>
          </div>

          <div className="col-lg-6 login-wrap-bg">
            <div className="login-wrapper">
              <div className="loginbox">
                <div className="login-right">
                  <div className="login-right-wrap">
                    <div className="account-logo">
                      <Link to="/login">
                        <img src={loginlogo} alt="#" />
                      </Link>
                    </div>
                    <h2>Candidate Login</h2>

                    <form onSubmit={handleLogin}>
                      <div className="form-group">
                        <label>
                          Email Address <span className="login-danger">*</span>
                        </label>
                        <input
                          className="form-control"
                          type="email"
                          value={identifier}
                          onChange={(event) => setIdentifier(event.target.value)}
                          placeholder="Use the email address from your application"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>
                          Password <span className="login-danger">*</span>
                        </label>
                        <input
                          type={passwordVisible ? "text" : "password"}
                          className="form-control pass-input"
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="Enter your temporary or updated password"
                          required
                        />
                        <span className="toggle-password" onClick={togglePasswordVisibility}>
                          {passwordVisible ? <FeatherIcon icon="eye-off" className="react-feather-custom" /> : <FeatherIcon icon="eye" className="react-feather-custom" />}
                        </span>
                      </div>

                      {errorMessage && (
                        <div className="alert alert-danger" role="alert">
                          {errorMessage}
                        </div>
                      )}

                      <div className="form-group login-btn">
                        <button type="submit" className="btn btn-primary btn-block" disabled={isSubmitting}>
                          {isSubmitting ? "Logging in..." : "Login"}
                        </button>
                      </div>
                    </form>

                    <div className="next-sign">
                      <p className="account-subtitle">
                        Approved candidates can log in with the email used during application and the temporary password shared after approval.
                      </p>
                      <div className="social-login">
                        <Link to="#">
                          <img src={loginicon01} alt="#" />
                        </Link>
                        <Link to="#">
                          <img src={loginicon02} alt="#" />
                        </Link>
                        <Link to="#">
                          <img src={loginicon03} alt="#" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
