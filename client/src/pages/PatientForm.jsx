import React from 'react';
import { Link } from 'react-router-dom';

const PatientForm = () => {
  return (
    <div style={{ padding: '60px 20px', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '48px', color: '#d32f2f' }}>Patient Registration</h1>
      <form style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <input type="text" placeholder="Full Name" style={inputStyle} />
        <input type="email" placeholder="Email" style={inputStyle} />
        <input type="tel" placeholder="Mobile Number" style={inputStyle} required />
        <button type="submit" style={buttonStyle('#d32f2f', 'white')}>
          Send OTP
        </button>
      </form>
      <p style={{ marginTop: '30px' }}>
        Already registered? <Link to="/login" style={{ color: '#d32f2f' }}>Login</Link>
      </p>
    </div>
  );
};

const inputStyle = {
  padding: '18px',
  fontSize: '20px',
  borderRadius: '12px',
  border: '2px solid #ddd',
};

export default PatientForm;