import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const OfficerPolicy = () => {
  const [policies, setPolicies] = useState([]);
  const navigate = useNavigate();

  const loadPolicies = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/policies/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPolicies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching policies:", err);
    }
  };

  useEffect(() => {
    loadPolicies();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Officer Policy Management</h2>

        {policies.length === 0 ? (
          <p>No policies found.</p>
        ) : (
          policies.map((p) => (
            <div key={p.id} style={styles.policyBox}>
              <p><strong>Policy ID:</strong> {p.id}</p>
              <p><strong>Policy Number:</strong> {p.policyNumber}</p>
              <p><strong>Start Date:</strong> {p.startDate || "N/A"}</p>
              <p><strong>End Date:</strong> {p.endDate || "N/A"}</p>
            </div>
          ))
        )}

        <button style={styles.backBtn} onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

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
    padding: "40px",
    borderRadius: "16px",
    width: "520px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    overflowY: "auto",
    maxHeight: "90vh",
  },
  title: { fontSize: "22px", marginBottom: "20px", color: "#333" },
  policyBox: {
    background: "#f9f9f9",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "10px",
    textAlign: "left",
    lineHeight: "1.6",
  },
  backBtn: {
    marginTop: "20px",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default OfficerPolicy;
