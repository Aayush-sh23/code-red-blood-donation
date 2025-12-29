import React from "react";
import { Link } from "react-router-dom";

const DonorForm = () => {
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
          boxShadow: "0 20px 50px rgba(211,47,47,0.15)",
          maxWidth: "600px",
          width: "100%",
          borderLeft: "10px solid #d32f2f",
        }}
      >
        <h1
          style={{
            fontSize: "48px",
            fontWeight: "900",
            color: "#d32f2f",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          Become a Blood Donor
        </h1>
        <p style={{ textAlign: "center", fontSize: "22px", marginBottom: "50px", color: "#555" }}>
          Register to save lives whenever an emergency arises near you.
        </p>

        <form style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
          <input
            type="text"
            placeholder="Full Name"
            required
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Email Address"
            required
            style={inputStyle}
          />
          <input
            type="tel"
            placeholder="Mobile Number"
            required
            style={inputStyle}
          />

          {/* Blood Group Dropdown */}
          <select style={selectStyle} required>
            <option value="" disabled selected>
              Select Blood Group
            </option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>

          {/* Location Input (Future: Google Maps Autocomplete) */}
          <input
            type="text"
            placeholder="Your Location (City/Area)"
            required
            style={inputStyle}
          />

          <button
            type="submit"
            style={buttonStyle("#d32f2f", "white")}
            onClick={(e) => {
              e.preventDefault();
              // Future: Send OTP → redirect to /otp
              alert("OTP sent to your mobile!");
              // window.location.href = "/otp";
            }}
          >
            Register & Send OTP
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "40px", fontSize: "20px" }}>
          Already registered?{" "}
          <Link to="/login" style={{ color: "#d32f2f", fontWeight: "bold" }}>
            Login here
          </Link>
        </p>

        <p style={{ textAlign: "center", marginTop: "20px", color: "#d32f2f", fontSize: "18px" }}>
          ❤️ Thank you for choosing to save lives!
        </p>
      </div>
    </div>
  );
};

/* Styles */
const inputStyle = {
  padding: "20px",
  fontSize: "20px",
  borderRadius: "16px",
  border: "2px solid #eee",
  background: "#f9f9f9",
  transition: "all 0.3s",
};

const selectStyle = {
  ...inputStyle,
  padding: "20px",
  fontSize: "20px",
  appearance: "none",
  background: "#f9f9f9 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath fill='%23d32f2f' d='M1 0l5 6 5-6z'/%3E%3C/svg%3E\") no-repeat right 20px center",
  backgroundSize: "12px",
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
  boxShadow: "0 12px 30px rgba(211,47,47,0.3)",
  transition: "all 0.3s",
});

export default DonorForm;