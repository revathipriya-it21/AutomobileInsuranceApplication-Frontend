import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const OfficerClaim = () => {
  const [claims, setClaims] = useState([]);
  const navigate = useNavigate();

  const loadClaims = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/claims/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setClaims(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching claims", err);
    }
  };

  const handleStatusChange = async (claimId, status) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:8080/api/claims/${claimId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!res.ok) throw new Error("Failed to update claim status");

      alert(`Claim ${status.toLowerCase()} successfully.`);
      loadClaims();
    } catch (err) {
      console.error(err);
      alert("Error updating claim status.");
    }
  };

  useEffect(() => {
    loadClaims();
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Officer Claim Management</h2>

        {claims.length === 0 ? (
          <p>No claims found.</p>
        ) : (
          claims.map((claim) => (
            <div key={claim.id} style={styles.claimBox}>
              <p>
                <strong>Claim ID:</strong> {claim.id}
              </p>
              <p>
                <strong>Claim Number:</strong> {claim.claimNumber}
              </p>
              <p>
                <strong>Policy ID:</strong> {claim.policy?.id}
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
                        : "#555",
                  }}
                >
                  {claim.status}
                </span>
              </p>

              {claim.status === "PENDING" && (
                <div style={styles.btnRow}>
                  <button
                    style={styles.approveBtn}
                    onClick={() => handleStatusChange(claim.id, "APPROVED")}
                  >
                    Approve
                  </button>
                  <button
                    style={styles.rejectBtn}
                    onClick={() => handleStatusChange(claim.id, "REJECTED")}
                  >
                    Reject
                  </button>
                </div>
              )}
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
  claimBox: {
    background: "#f9f9f9",
    padding: "12px",
    borderRadius: "8px",
    marginBottom: "10px",
    textAlign: "left",
  },
  btnRow: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginTop: "10px",
  },
  approveBtn: {
    backgroundColor: "#4caf50",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  rejectBtn: {
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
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

export default OfficerClaim;
