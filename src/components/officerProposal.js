import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

console.log("OfficerProposal component loaded");


const OfficerProposal = () => {
  const [proposals, setProposals] = useState([]);
  const [proposalId, setProposalId] = useState("");
  const [action, setAction] = useState(""); // APPROVED or REJECTED
  const navigate = useNavigate();

  // Load all proposals when officer page opens
  useEffect(() => {
    fetchProposals();
  }, []);

  // Fetch all proposals from backend
  const fetchProposals = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:8080/api/proposals/all", {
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

  // Approve or Reject proposal by ID
  const updateStatus = async () => {
    if (!proposalId || !action) {
      alert("Please enter a Proposal ID and choose an action.");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        `http://localhost:8080/api/proposals/${proposalId}/status`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: action }),
        }
      );

      if (res.ok) {
        alert(`Proposal ${action} successfully!`);
        setProposalId("");
        setAction("");
        fetchProposals(); // Refresh list
      } else {
        alert("Failed to update proposal status.");
      }
    } catch (err) {
      console.error("Error updating proposal:", err);
      alert("Something went wrong while updating status.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Manage Proposals</h2>

        <div style={styles.section}>
          <h3 style={styles.heading}>All Submitted Proposals</h3>
          {proposals.length === 0 ? (
            <p style={styles.noData}>No proposals found.</p>
          ) : (
            <div style={styles.proposalList}>
              {proposals.map((p) => (
                <div key={p.id} style={styles.proposalBox}>
                  <p><strong>ID:</strong> {p.id}</p>
                  <p><strong>Customer:</strong> {p.customer?.email || "N/A"}</p>
                  <p><strong>Details:</strong> {p.vehicleDetails}</p>
                  <p><strong>Status:</strong> {p.status}</p>
                  <p><strong>Created:</strong> {new Date(p.createdAt).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={styles.section}>
          <h3 style={styles.heading}>Approve or Reject Proposal</h3>
          <input
            type="number"
            placeholder="Enter Proposal ID"
            value={proposalId}
            onChange={(e) => setProposalId(e.target.value)}
            style={styles.input}
          />

          <select
            value={action}
            onChange={(e) => setAction(e.target.value)}
            style={styles.input}
          >
            <option value="">Select Action</option>
            <option value="APPROVED">Approve</option>
            <option value="REJECTED">Reject</option>
          </select>

          <button onClick={updateStatus} style={styles.submitBtn}>
            Update Status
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
  title: { fontSize: "22px", marginBottom: "20px", color: "#333" },
  section: { marginTop: "20px" },
  heading: { fontSize: "16px", fontWeight: "600", color: "#3c9d9b", marginBottom: "12px" },
 input: {
  padding: "10px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  marginBottom: "10px",
  width: "100%",
  boxSizing: "border-box",
  fontSize: "14px",
},

  submitBtn: {
    backgroundColor: "#3c9d9b",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
  },
  backBtn: {
    marginTop: "20px",
    backgroundColor: "#ff4d4f",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "15px",
  },
  proposalBox: {
    background: "#f9f9f9",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "10px",
    textAlign: "left",
  },
  proposalList: { marginTop: "10px" },
  noData: { color: "#888", fontSize: "14px" },
};

export default OfficerProposal;
