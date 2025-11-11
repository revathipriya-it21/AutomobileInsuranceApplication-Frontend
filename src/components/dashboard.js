import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [userRole, setUserRole] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      navigate("/login");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUserRole(decoded.role);
      setEmail(decoded.sub || decoded.email);
    } catch (error) {
      console.error("Error decoding token:", error);
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {userRole === "ROLE_ADMIN" && "Welcome, Admin"}
          {userRole === "ROLE_OFFICER" && "Welcome, Officer"}
          {userRole === "ROLE_USER" && "Welcome, User"}
        </h2>

        <p style={styles.subtitle}>
          Logged in as: <strong>{email}</strong>
        </p>

        {/* USER DASHBOARD */}
        {userRole === "ROLE_USER" && (
          <div style={styles.section}>
            <h3 style={styles.heading}>User Dashboard</h3>
            <div style={styles.actions}>
              <button
                style={styles.linkBtn}
                onClick={() => navigate("/proposal", { state: { action: "create" } })}
              >
                Manage Proposals
              </button>

              <button
                style={styles.linkBtn}
                onClick={() => navigate("/view-policies")}
              >
                View Policies
              </button>

              <button
                style={styles.linkBtn}
                onClick={() => navigate("/payment")}
              >
                Manage Payments
              </button>

              <button
                style={styles.linkBtn}
                onClick={() => navigate("/claim")}
              >
                Manage Claims
              </button>
            </div>
          </div>
        )}

        {/* OFFICER DASHBOARD */}
        {userRole === "ROLE_OFFICER" && (
          <div style={styles.section}>
            <h3 style={styles.heading}>Officer Dashboard</h3>
            <div style={styles.actions}>
              <button
                style={styles.linkBtn}
                onClick={() => navigate("/officer-proposals")}
              >
                Manage Proposals
              </button>

              <button
                style={styles.linkBtn}
                onClick={() => navigate("/officer-claims")}
              >
                Manage Claims
              </button>

              <button
                style={styles.linkBtn}
                onClick={() => navigate("/officer-policies")}
              >
                View Policies
              </button>

              <button
                style={styles.linkBtn}
                onClick={() => navigate("/officer-payments")}
              >
                View Payments
              </button>
            </div>
          </div>
        )}

        <button onClick={handleLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </div>
  );
};

// ===== STYLES =====
const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #a8edea, #fed6e3)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    backgroundColor: "white",
    padding: "40px 50px",
    borderRadius: "16px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    width: "420px",
  },
  title: {
    color: "#333",
    fontSize: "22px",
    marginBottom: "6px",
  },
  subtitle: {
    color: "#777",
    fontSize: "14px",
    marginBottom: "20px",
  },
  section: {
    marginTop: "10px",
  },
  heading: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#3c9d9b",
    marginBottom: "12px",
  },
  actions: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  linkBtn: {
    background: "#f1f1f1",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
    fontSize: "14px",
  },
  logoutBtn: {
    marginTop: "25px",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
  },
};

export default Dashboard;
