import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const [policies, setPolicies] = useState([]);
  const [payments, setPayments] = useState([]);
  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [amount, setAmount] = useState("");
  const [showPayments, setShowPayments] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    loadPolicies();
    loadPayments();
  }, []);

  const loadPolicies = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/policies/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPolicies(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const loadPayments = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/payments/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPayments(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePay = async () => {
    if (!selectedPolicy || !amount) {
      alert("Please enter a valid amount.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          policyId: selectedPolicy.id,
          amount: parseFloat(amount),
        }),
      });

      if (res.ok) {
        alert("Payment successful!");
        setSelectedPolicy(null);
        setAmount("");
        loadPayments();
        loadPolicies();
      } else {
        alert("Payment failed!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getPaymentForPolicy = (policyId) =>
    payments.find((p) => p.policyId === policyId);

  const unpaidPolicies = policies.filter((p) => !getPaymentForPolicy(p.id));

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Manage Payments</h2>

        {!showPayments ? (
          <>
            <div style={styles.scrollArea}>
              {unpaidPolicies.length === 0 ? (
                <p style={styles.text}>No unpaid policies available.</p>
              ) : (
                unpaidPolicies.map((policy) => (
                  <div key={policy.id} style={styles.policyBox}>
                    <p>
                      <strong>Policy ID:</strong> {policy.id}
                    </p>
                    <p>
                      <strong>Policy Number:</strong>{" "}
                      {policy.policyNumber || "N/A"}
                    </p>
                    <button
                      style={styles.payBtn}
                      onClick={() => setSelectedPolicy(policy)}
                    >
                      Pay Now
                    </button>
                  </div>
                ))
              )}
            </div>

            {selectedPolicy && (
              <div style={styles.paymentBox}>
                <h4>Pay for Policy #{selectedPolicy.id}</h4>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  style={styles.input}
                />
                <div style={styles.btnRow}>
                  <button style={styles.confirmBtn} onClick={handlePay}>
                    Confirm
                  </button>
                  <button
                    style={styles.cancelBtn}
                    onClick={() => {
                      setSelectedPolicy(null);
                      setAmount("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div style={styles.bottomBtns}>
              <button
                style={styles.viewBtn}
                onClick={() => setShowPayments(true)}
              >
                View Payments
              </button>
              <button
                style={styles.backBtn}
                onClick={() => navigate("/dashboard")}
              >
                Back to Dashboard
              </button>
            </div>
          </>
        ) : (
          <>
            <h3 style={styles.subTitle}>My Payments</h3>
            <div style={styles.scrollArea}>
              {payments.length === 0 ? (
                <p style={styles.text}>No payments found.</p>
              ) : (
                payments.map((p) => (
                  <div key={p.id} style={styles.paymentCard}>
                    <p>
                      <strong>Payment ID:</strong> {p.id}
                    </p>
                    <p>
                      <strong>Policy ID:</strong> {p.policyId}
                    </p>
                    <p>
                      <strong>Amount:</strong> ₹{p.amount}
                    </p>
                    <p>
                      <strong>Status:</strong> {p.status}
                    </p>
                    <p>
                      <strong>Date:</strong>{" "}
                      {new Date(p.paymentDate).toLocaleString()}
                    </p>
                  </div>
                ))
              )}
            </div>

            <div style={styles.bottomBtns}>
              <button
                style={styles.viewBtn}
                onClick={() => setShowPayments(false)}
              >
                Back to Payments
              </button>
              <button
                style={styles.backBtn}
                onClick={() => navigate("/dashboard")}
              >
                Back to Dashboard
              </button>
            </div>
          </>
        )}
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
    background: "#fff",
    padding: "40px",
    borderRadius: "20px",
    width: "500px",
    height: "85vh",
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
  },
  title: { fontSize: "22px", marginBottom: "15px", color: "#333" },
  subTitle: { fontSize: "20px", marginBottom: "10px", color: "#333" },
  scrollArea: {
    flexGrow: 1,
    overflowY: "auto",
    paddingRight: "5px",
  },
  policyBox: {
    background: "#f9f9f9",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "12px",
    textAlign: "left",
  },
  paymentCard: {
    background: "#f9f9f9",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "12px",
    textAlign: "left",
  },
  paymentBox: {
    background: "#f3f3f3",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "15px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "80%",
    marginBottom: "10px",
  },
  btnRow: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
  },
  payBtn: {
    backgroundColor: "#3c9d9b",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "8px",
  },
  confirmBtn: {
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  cancelBtn: {
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  viewBtn: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  backBtn: {
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  bottomBtns: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    marginTop: "15px",
  },
  text: { color: "#555", fontSize: "15px" },
};

export default Payment;
