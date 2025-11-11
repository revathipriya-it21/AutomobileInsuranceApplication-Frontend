import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Policy = () => {
  const [policies, setPolicies] = useState([]);
  const [payments, setPayments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPolicies();
    fetchPayments();
  }, []);

  const fetchPolicies = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/policies/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to load policies");
      const data = await res.json();
      setPolicies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching policies:", err);
      alert("Error loading your policies.");
    }
  };

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/payments/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to load payments");
      const data = await res.json();
      setPayments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching payments:", err);
    }
  };

  const getPaymentStatus = (policyId) => {
    if (!payments || payments.length === 0) return "Pending";
    const relatedPayments = payments.filter(
      (p) => p.policyId === policyId || p.policy_id === policyId
    );
    if (relatedPayments.length === 0) return "Pending";
    const latest = relatedPayments[relatedPayments.length - 1];
    const status = (latest.status || "").toUpperCase();
    if (status === "SUCCESS" || status === "PAID") return "Paid";
    return "Pending";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>My Policies</h2>

        <div style={styles.scrollArea}>
          {policies.length === 0 ? (
            <p style={styles.emptyText}>No policies found.</p>
          ) : (
            policies.map((p) => (
              <div key={p.id} style={styles.policyBox}>
                <p>
                  <strong>Policy ID:</strong> {p.id}
                </p>
                <p>
                  <strong>Policy Number:</strong>{" "}
                  {p.policyNumber || p.policy_number}
                </p>
                <p>
                  <strong>Start Date:</strong>{" "}
                  {new Date(p.startDate || p.start_date).toLocaleDateString()}
                </p>
                <p>
                  <strong>End Date:</strong>{" "}
                  {new Date(p.endDate || p.end_date).toLocaleDateString()}
                </p>
                <p>
                  <strong>Payment Status:</strong>{" "}
                  {getPaymentStatus(p.id) === "Paid" ? (
                    <span style={styles.statusPaid}>Paid</span>
                  ) : (
                    <span style={styles.statusPending}>Make Payment</span>
                  )}
                </p>
              </div>
            ))
          )}
        </div>

        <div style={styles.btnContainer}>
          <button onClick={() => navigate("/dashboard")} style={styles.backBtn}>
            Back to Dashboard
          </button>
        </div>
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
    overflow: "hidden",
  },
  card: {
    backgroundColor: "#fff",
    padding: "35px",
    borderRadius: "16px",
    width: "500px",
    maxHeight: "90vh",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#333",
  },
  scrollArea: {
    overflowY: "auto",
    maxHeight: "60vh",
    paddingRight: "6px",
  },
  policyBox: {
    background: "#f9f9f9",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "12px",
    textAlign: "left",
    border: "1px solid #e0e0e0",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.05)",
  },
  emptyText: {
    color: "#555",
    fontSize: "14px",
    marginTop: "10px",
  },
  statusPaid: {
    color: "green",
    fontWeight: "bold",
  },
  statusPending: {
    color: "#d9534f",
    fontWeight: "bold",
  },
  btnContainer: {
    display: "flex",
    justifyContent: "center",
    marginTop: "20px",
  },
  backBtn: {
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
};

export default Policy;
