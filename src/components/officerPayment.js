import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const OfficerPayment = () => {
  const [payments, setPayments] = useState([]);
  const navigate = useNavigate();

  const loadPayments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/payments/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPayments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching payments:", err);
    }
  };

  useEffect(() => {
    loadPayments();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Officer Payment Management</h2>

        {payments.length === 0 ? (
          <p>No payments found.</p>
        ) : (
          payments.map((p) => (
            <div key={p.id} style={styles.paymentBox}>
              <p><strong>Payment ID:</strong> {p.id}</p>
              <p><strong>Policy ID:</strong> {p.policy?.id || p.policyId || "N/A"}</p>
              <p><strong>Amount:</strong> ₹{p.amount || "0"}</p>
              <p><strong>Payment Date:</strong> {p.paymentDate || "N/A"}</p>
              <p>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color:
                      p.status === "SUCCESS"
                        ? "green"
                        : p.status === "FAILED"
                        ? "red"
                        : "#555",
                  }}
                >
                  {p.status}
                </span>
              </p>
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
  paymentBox: {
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

export default OfficerPayment;
