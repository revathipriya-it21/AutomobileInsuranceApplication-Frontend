import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Proposal = () => {
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [vehicleDetails, setVehicleDetails] = useState("");
  const [policyType, setPolicyType] = useState("");
  const [proposals, setProposals] = useState([]);
  const [isViewMode, setIsViewMode] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (isViewMode) fetchProposals();
  }, [isViewMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const combinedDetails = `${vehicleNumber} - ${vehicleDetails} - ${policyType} Policy`;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/proposals/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ vehicleDetails: combinedDetails }),
      });

      if (!res.ok) {
        alert("Failed to submit proposal.");
        return;
      }

      alert("Proposal submitted successfully!");
      setVehicleNumber("");
      setVehicleDetails("");
      setPolicyType("");
      setIsViewMode(true);
      fetchProposals();
    } catch (err) {
      console.error("Error submitting proposal:", err);
      alert("Something went wrong while submitting the proposal.");
    }
  };

  const fetchProposals = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/proposals/my", {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        alert("Failed to load proposals.");
        return;
      }

      const data = await res.json();
      setProposals(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching proposals:", err);
      alert("Something went wrong while fetching proposals.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {isViewMode ? "My Proposals" : "Create Proposal"}
        </h2>

        {!isViewMode ? (
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="Vehicle Number"
              value={vehicleNumber}
              onChange={(e) => setVehicleNumber(e.target.value)}
              style={styles.input}
              required
            />
            <input
              type="text"
              placeholder="Vehicle Details"
              value={vehicleDetails}
              onChange={(e) => setVehicleDetails(e.target.value)}
              style={styles.input}
              required
            />
            <select
              value={policyType}
              onChange={(e) => setPolicyType(e.target.value)}
              style={styles.input}
              required
            >
              <option value="">Select Policy Type</option>
              <option value="Zero Depreciation Cover">
                Zero Depreciation Cover
              </option>
              <option value="Third-Party Liability Insurance">
                Third-Party Liability Insurance
              </option>
              <option value="Personal Accident Cover">
                Personal Accident Cover
              </option>
            </select>

            <button type="submit" style={styles.submitBtn}>
              Submit Proposal
            </button>
          </form>
        ) : (
          <div style={styles.proposalList}>
            {proposals.length === 0 ? (
              <p style={styles.noData}>No proposals found.</p>
            ) : (
              proposals.map((p) => (
                <div key={p.id} style={styles.proposalBox}>
                  <p><strong>ID:</strong> {p.id}</p>
                  <p><strong>Details:</strong> {p.vehicleDetails}</p>
                  <p><strong>Proposal Status:</strong> {p.status}</p>
                  <p>
                    <strong>Created:</strong>{" "}
                    {p.createdAt
                      ? new Date(p.createdAt).toLocaleString()
                      : "N/A"}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        <div style={styles.toggleButtons}>
          <button
            style={styles.secondaryBtn}
            onClick={() => setIsViewMode(false)}
          >
            Create
          </button>
          <button
            style={styles.secondaryBtn}
            onClick={() => setIsViewMode(true)}
          >
            View
          </button>
        </div>

        <button onClick={() => navigate("/dashboard")} style={styles.backBtn}>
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
    padding: "40px 50px",
    borderRadius: "16px",
    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    width: "460px",
    overflowY: "auto",
    maxHeight: "90vh",
  },
  title: { fontSize: "22px", marginBottom: "16px", color: "#333" },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "12px",
  },
  input: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  submitBtn: {
    backgroundColor: "#3c9d9b",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  secondaryBtn: {
    backgroundColor: "#f1f1f1",
    border: "none",
    padding: "8px 12px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  backBtn: {
    marginTop: "16px",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  proposalList: { marginTop: "10px", textAlign: "left" },
  proposalBox: {
    background: "#f9f9f9",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  noData: { color: "#888", fontSize: "14px" },
  toggleButtons: {
    marginTop: 12,
    display: "flex",
    gap: 8,
    justifyContent: "center",
  },
};

export default Proposal;
