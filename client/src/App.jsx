
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import axios from 'axios';  
import Landing from "./pages/Landing";
import SignUpLogin from "./pages/SignUpLogin"; // Yeh file use kar rahe hain
import OTPVerify from "./pages/OTPVerify";
import HospitalProfile from "./pages/HospitalProfile";
import HospitalDashboard from "./pages/HospitalDashboard";
import DonorProfile from "./pages/DonorProfile";
import DonorDashboard from "./pages/DonorDashboard";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />

      {/* Role-Based Auth – :role param */}
      <Route path="/auth/:role" element={<SignUpLogin />} />

      <Route path="/otp" element={<OTPVerify />} />

      {/* <Route path="/hospital/profile" element={<HospitalProfile />} /> */}
      <Route path="/donor/profile" element={<DonorProfile />} />

      <Route path="/hospital/dashboard" element={<HospitalDashboard />} />
      <Route path="/donor/dashboard" element={<DonorDashboard />} />

      <Route path="*" element={
        <div style={{
          minHeight: '100vh',
          background: '#fff9f9',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '120px', color: '#d32f2f' }}>404</h1>
          <p style={{ fontSize: '36px' }}>Page Not Found</p>
          <Link to="/" style={{ fontSize: '28px', color: '#d32f2f', textDecoration: 'none', padding: '20px 50px', background: 'white', border: '6px solid #d32f2f', borderRadius: '30px' }}>
            ← Back to Home
          </Link>
        </div>
      } />
    </Routes>
    
  );
};

export default App;