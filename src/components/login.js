import React, { useState } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8080/api/auth/login", {
        email,
        password,
      });

      const token = response.data.token;
      localStorage.setItem("token", token);
      alert("Login successful!");

      const decoded = jwtDecode(token);
      const role = decoded.role;
      if (role) {
        navigate("/dashboard");
      } else {
        alert("Unknown role! Cannot redirect.");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid credentials or server issue");
    }
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.overlay}></div>
      <div style={styles.container}>
        <div style={styles.box}>
          <h1 style={styles.title}>Automobile Insurance System</h1>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />

            <div style={styles.passwordContainer}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={styles.input}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            <button type="submit" style={styles.button}>Login</button>

            <p style={styles.registerText}>
              New user?{" "}
              <a href="/register" style={styles.link}>
                Register here
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    height: "100vh",
    width: "100vw",
    backgroundImage: "url('/cartwo.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(255, 255, 255, 0.05)",
    zIndex: 0,
  },
  container: {
    position: "relative",
    right: "100px",
    zIndex: 2,
  },
  box: {
    backgroundColor: "rgba(255, 255, 255, 0.75)",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.25)",
    width: "380px",
    textAlign: "center",
    backdropFilter: "blur(8px)",
  },
  title: {
    marginBottom: "25px",
    color: "#1a1a1a",
    fontSize: "20px",
    fontWeight: "600",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "14px",
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
  },
  passwordContainer: {
    position: "relative",
  },
  eyeIcon: {
    position: "absolute",
    right: "12px",
    top: "13px",
    cursor: "pointer",
    color: "#555",
  },
  button: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    transition: "0.3s",
  },
  registerText: {
    marginTop: "10px",
    color: "#333",
  },
  link: {
    color: "#28a745",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default Login;
