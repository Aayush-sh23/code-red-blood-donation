import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const OTPVerification = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Future mein real OTP verify hoga
    // Abhi testing ke liye role ke hisab se dashboard
    const role = new URLSearchParams(window.location.search).get('role') || 'patient';
    if (role === 'donor') navigate('/test/donor');
    else if (role === 'hospital') navigate('/test/hospital');
    else navigate('/test/patient');
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom, #fff9f9, #ffffff)",
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{
        maxWidth: "500px",
        width: "100%",
        background: "white",
        padding: "50px 40px",
        borderRadius: "28px",
        boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "44px", color: "#d32f2f", marginBottom: "20px" }}>
          Verify OTP
        </h1>
        <p style={{ fontSize: "20px", color: "#555", marginBottom: "40px" }}>
          Enter the 6-digit OTP sent to your mobile
        </p>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="______"
            maxLength="6"
            style={{
              width: "100%",
              padding: "20px",
              fontSize: "32px",
              letterSpacing: "12px",
              textAlign: "center",
              borderRadius: "16px",
              border: "2px solid #eee",
              marginBottom: "30px"
            }}
            required
          />
          <button type="submit" style={{
            width: "100%",
            padding: "22px",
            fontSize: "24px",
            fontWeight: "800",
            backgroundColor: "#d32f2f",
            color: "white",
            border: "none",
            borderRadius: "22px",
            cursor: "pointer"
          }}>
            Verify & Continue
          </button>
        </form>
        <p style={{ marginTop: "30px" }}>
          <Link to="/" style={{ color: "#777" }}>← Back to Home</Link>
        </p>
      </div>
    </div>
  );
};

export default OTPVerification;