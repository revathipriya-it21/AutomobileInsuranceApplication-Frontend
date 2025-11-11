import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Claim = () => {
  const [policyId, setPolicyId] = useState("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [description, setDescription] = useState("");
  const [claims, setClaims] = useState([]);
  const [showClaims, setShowClaims] = useState(false);
  const navigate = useNavigate();

  const loadClaims = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/claims/my", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setClaims(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching claims", err);
    }
  };

  const handleCreateClaim = async () => {
    if (!policyId || !description.trim()) {
      alert("Please enter both Policy ID and Description.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:8080/api/claims/create/${policyId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ description }),
        }
      );

      if (!res.ok) throw new Error("Failed to create claim");

      alert("Claim requested successfully!");
      setDescription("");
      setPolicyId("");
      setPolicyNumber("");
      loadClaims();
      setShowClaims(true);
    } catch (err) {
      console.error(err);
      alert("Error creating claim. Please try again.");
    }
  };

  useEffect(() => {
    if (showClaims) loadClaims();
  }, [showClaims]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Request Claims</h2>

        {!showClaims && (
          <>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Policy ID:</label>
              <input
                type="number"
                placeholder="Enter Policy ID"
                value={policyId}
                onChange={(e) => setPolicyId(e.target.value)}
                style={styles.input}
                onWheel={(e) => e.target.blur()}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Policy Number:</label>
              <input
                type="text"
                placeholder="Enter Policy Number"
                value={policyNumber}
                onChange={(e) => setPolicyNumber(e.target.value)}
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Description:</label>
              <textarea
                placeholder="Enter claim description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={styles.textarea}
              />
            </div>

            <div style={styles.btnRow}>
              <button style={styles.createBtn} onClick={handleCreateClaim}>
                Create Claim
              </button>
              <button
                style={styles.viewBtn}
                onClick={() => {
                  loadClaims();
                  setShowClaims(true);
                }}
              >
                View Claims
              </button>
            </div>
          </>
        )}

        {showClaims && (
          <>
            <h3 style={styles.subTitle}>My Claims</h3>
            <div style={styles.scrollArea}>
              {claims.length === 0 ? (
                <p>No claims found.</p>
              ) : (
                claims.map((claim) => (
                  <div key={claim.id} style={styles.claimBox}>
                    <p>
                      <strong>Claim ID:</strong> {claim.id || "N/A"}
                    </p>
                    <p>
                      <strong>Policy ID:</strong>{" "}
                      {claim.policy?.id || claim.policyId || "N/A"}
                    </p>
                    <p>
                      <strong>Description:</strong> {claim.description}
                    </p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <span
                        style={{
                          color:
                            claim.status === "APPROVED"
                              ? "green"
                              : claim.status === "REJECTED"
                              ? "red"
                              : "#d9534f",
                          fontWeight: "600",
                        }}
                      >
                        {claim.status
                          ? claim.status.charAt(0) +
                            claim.status.slice(1).toLowerCase()
                          : "Pending"}
                      </span>
                    </p>
                  </div>
                ))
              )}
            </div>

            <div style={styles.btnRow}>
              <button
                style={{
                  ...styles.backBtnSmall,
                  backgroundColor: "#6c757d",
                }}
                onClick={() => setShowClaims(false)}
              >
                Back to Create Claim
              </button>
              <button
                style={{
                  ...styles.backBtn,
                  marginLeft: "10px",
                }}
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
    overflowY: "auto",
  },
  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "16px",
    width: "480px",
    maxHeight: "90vh",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    overflowY: "auto",
  },
  title: { fontSize: "22px", marginBottom: "20px", color: "#333" },
  subTitle: { fontSize: "18px", marginBottom: "15px", color: "#333" },
  inputGroup: { marginBottom: "15px", textAlign: "left" },
  label: { fontWeight: "600", fontSize: "14px" },
  input: {
    width: "100%",
    padding: "8px",
    marginTop: "5px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  textarea: {
    width: "100%",
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    resize: "none",
    minHeight: "60px",
    marginTop: "5px",
  },
  btnRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "15px",
    marginTop: "15px",
    flexWrap: "wrap",
  },
  createBtn: {
    backgroundColor: "#3c9d9b",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  viewBtn: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  claimBox: {
    background: "#f9f9f9",
    padding: "14px",
    borderRadius: "8px",
    marginBottom: "10px",
    textAlign: "left",
    border: "1px solid #e0e0e0",
  },
  scrollArea: {
    maxHeight: "250px",
    overflowY: "auto",
    paddingRight: "5px",
  },
  backBtnSmall: {
    backgroundColor: "#999",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  backBtn: {
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Claim;
