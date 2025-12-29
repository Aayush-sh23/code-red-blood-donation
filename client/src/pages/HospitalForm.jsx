import React from "react";
import { Link } from "react-router-dom";

const HospitalForm = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #fff9f9, #ffffff)",
        fontFamily: '"Segoe UI", Roboto, sans-serif',
        color: "#333",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "60px 50px",
          borderRadius: "28px",
          boxShadow: "0 20px 50px rgba(25,118,210,0.15)",
          maxWidth: "600px",
          width: "100%",
          borderLeft: "10px solid #1976d2",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            fontWeight: "900",
            color: "#1976d2",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Hospital Registration
        </h1>
        <p style={{ textAlign: "center", fontSize: "22px", marginBottom: "50px", color: "#555" }}>
          Join CODE RED to raise emergency blood requests instantly.
        </p>

        <form style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <input
            type="text"
            placeholder="Hospital Name"
            required
            style={inputStyle}
          />
          <input
            type="tel"
            placeholder="Contact Phone Number"
            required
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Full Address / Location"
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={buttonStyle("#1976d2", "white")}
            onClick={(e) => {
              e.preventDefault();
              alert("Registration request sent! Admin will verify soon.");
              // Future: OTP or admin approval flow
            }}
          >
            Submit for Verification
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "40px", fontSize: "20px" }}>
          Already registered?{" "}
          <Link to="/login" style={{ color: "#1976d2", fontWeight: "bold" }}>
            Login here
          </Link>
        </p>

        <p style={{ textAlign: "center", marginTop: "20px", color: "#1976d2", fontSize: "18px" }}>
          We verify all hospitals for safety and trust.
        </p>
      </div>
    </div>
  );
};

/* Same styles as DonorForm */
const inputStyle = {
  padding: "20px",
  fontSize: "20px",
  borderRadius: "16px",
  border: "2px solid #eee",
  background: "#f9f9f9",
  transition: "all 0.3s",
};

const buttonStyle = (bg, color) => ({
  padding: "22px",
  fontSize: "24px",
  fontWeight: "800",
  backgroundColor: bg,
  color,
  border: "none",
  borderRadius: "18px",
  cursor: "pointer",
  boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
  transition: "all 0.3s",
});

export default HospitalForm;