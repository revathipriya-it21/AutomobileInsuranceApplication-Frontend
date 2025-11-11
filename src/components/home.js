import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        <h1 style={styles.title}>Welcome to Automobile Insurance System</h1>
        <p style={styles.subtitle}>
          Protect your vehicle and enjoy hassle-free claims with our trusted automobile insurance.
        </p>

        <div style={styles.policyContainer}>
          <div style={styles.card}>
            <h3>Car Insurance</h3>
            <p>Secure your car against damages, theft, and accidents.</p>
          </div>

          <div style={styles.card}>
            <h3>Two-Wheeler Insurance</h3>
            <p>Protect your bike or scooter with affordable coverage.</p>
          </div>

          <div style={styles.card}>
            <h3>Commercial Vehicle Insurance</h3>
            <p>Comprehensive protection for business and transport vehicles.</p>
          </div>

          <div style={styles.card}>
            <h3>Third-Party Liability Insurance</h3>
            <p>Stay covered against third-party damages and legal issues.</p>
          </div>

          <div style={styles.card}>
            <h3>Personal Accident Cover</h3>
            <p>Get financial protection for injuries or fatalities due to accidents.</p>
          </div>

          <div style={styles.card}>
            <h3>Zero Depreciation Cover</h3>
            <p>Claim full vehicle value without depreciation deductions.</p>
          </div>
        </div>

        <button style={styles.loginButton} onClick={handleLoginClick}>
          Login
        </button>

        <footer style={styles.footer}>
          <p>Over 10,000+ active policies | 1,000+ claims served successfully</p>
        </footer>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #a8edea, #fed6e3)", 
    padding: "40px 20px",
  },
  container: {
    textAlign: "center",
    fontFamily: "'Poppins', sans-serif",
    width: "90%",
    maxWidth: "1200px",
  },
  title: {
    fontSize: "28px",
    color: "#333",
    marginBottom: "10px",
  },
  subtitle: {
    color: "#555",
    marginBottom: "40px",
  },
  policyContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  loginButton: {
    marginTop: "40px",
    padding: "12px 40px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
  },
  footer: {
    marginTop: "40px",
    color: "#444",
    fontSize: "14px",
  },
};

export default Home;
