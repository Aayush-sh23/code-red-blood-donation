import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function Auth() {
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const role = searchParams.get('role') || 'donor';

  const sendOTP = async () => {
    if (mobile.length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/send-otp', { 
        mobile: '+91' + mobile, // Indian number format
        role 
      });
      navigate('/otp', { state: { mobile: '+91' + mobile, role } });
    } catch (err) {
      alert('Failed to send OTP. Check console or backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #fff9f9, #ffffff)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      position: 'relative'
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '10%',
        fontSize: '120px',
        color: '#d32f2f',
        opacity: '0.08',
        animation: 'float 10s ease-in-out infinite'
      }}>🩸</div>

      <div style={{
        background: 'white',
        padding: '60px 50px',
        borderRadius: '30px',
        boxShadow: '0 20px 60px rgba(211, 47, 47, 0.2)',
        width: '100%',
        maxWidth: '500px',
        textAlign: 'center',
        animation: 'fadeInUp 1s ease-out'
      }}>
        <h2 style={{
          fontSize: '48px',
          fontWeight: '900',
          color: '#d32f2f',
          marginBottom: '20px'
        }}>
          Welcome to CODE RED
        </h2>

        <p style={{
          fontSize: '24px',
          color: '#444',
          marginBottom: '40px'
        }}>
          {role === 'hospital' ? 'Hospital Login / Signup' : 'Donor Login / Signup'}
        </p>

        <div style={{ marginBottom: '30px' }}>
          <input
            type="tel"
            placeholder="Enter your mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
            style={{
              width: '100%',
              padding: '20px',
              fontSize: '22px',
              border: '3px solid #e57373',
              borderRadius: '16px',
              textAlign: 'center',
              outline: 'none',
              transition: 'all 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#d32f2f'}
            onBlur={(e) => e.target.style.borderColor = '#e57373'}
          />
        </div>

        <button
          onClick={sendOTP}
          disabled={loading}
          style={{
            width: '100%',
            padding: '22px',
            fontSize: '28px',
            fontWeight: 'bold',
            color: 'white',
            backgroundColor: '#d32f2f',
            border: 'none',
            borderRadius: '16px',
            cursor: 'pointer',
            boxShadow: '0 12px 30px rgba(211, 47, 47, 0.4)',
            transition: 'all 0.4s'
          }}
          onMouseOver={(e) => {
            if (!loading) e.target.style.backgroundColor = '#b71c1c';
            e.target.style.transform = 'translateY(-5px)';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = '#d32f2f';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>

        <p style={{
          marginTop: '30px',
          fontSize: '18px',
          color: '#666'
        }}>
          We will send a 6-digit OTP to verify your number
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(-30px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}