
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function OTPVerify() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { mobile, role } = location.state || {};

  const handleChange = (index, value) => {
    if (!/^\d$/.test(value) && value !== '') return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      document.getElementById(`otp-${index - 1}`).focus();
    }
  };

  const verifyOTP = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setError('Please enter all 6 digits');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-otp', {
        mobile,
        otp: otpCode
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('userRole', role);
      localStorage.setItem('userId', res.data.user._id);

      // Direct dashboard if hospital (profile skip)
      if (role === 'hospital') {
        navigate('/hospital/dashboard');
      } else if (role === 'donor') {
        navigate('/donor/profile');
      } else {
        navigate('/patient/dashboard');
      }
    } catch (err) {
      setError('Invalid OTP. Please try again.');
      setOtp(['', '', '', '', '', '']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 20px',
      fontFamily: '"Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '120px 100px',
        borderRadius: '56px',
        boxShadow: '0 50px 120px rgba(211, 47, 47, 0.3)',
        width: '100%',
        maxWidth: '720px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '76px',
          fontWeight: '900',
          color: '#d32f2f',
          marginBottom: '50px',
          letterSpacing: '-2px'
        }}>
          Verify OTP
        </h2>

        <p style={{
          fontSize: '30px',
          color: '#555',
          marginBottom: '100px',
          lineHeight: '1.7'
        }}>
          A 6-digit code has been sent to<br />
          <strong style={{ color: '#d32f2f', fontSize: '36px', fontWeight: '700' }}>
            {mobile}
          </strong>
        </p>

        {/* Premium OTP Boxes */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '40px',
          marginBottom: '80px'
        }}>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div
              key={index}
              style={{
                position: 'relative',
                width: '100px',
                height: '110px'
              }}
            >
              <input
                id={`otp-${index}`}
                type="password"
                maxLength="1"
                value={otp[index]}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                style={{
                  width: '100%',
                  height: '100%',
                  fontSize: '56px',
                  textAlign: 'center',
                  border: 'none',
                  borderRadius: '36px',
                  backgroundColor: '#fff5f5',
                  outline: 'none',
                  boxShadow: 'inset 0 0 0 7px #e57373',
                  color: 'transparent',
                  caretColor: '#d32f2f',
                  transition: 'all 0.4s ease'
                }}
                onFocus={(e) => {
                  e.target.style.boxShadow = 'inset 0 0 0 8px #d32f2f, 0 0 40px rgba(211, 47, 47, 0.6)';
                  e.target.style.transform = 'scale(1.1)';
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = 'inset 0 0 0 7px #e57373';
                  e.target.style.transform = 'scale(1)';
                }}
              />
              {/* Asterisk for filled */}
              {otp[index] && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: '80px',
                  color: '#d32f2f',
                  pointerEvents: 'none',
                  fontWeight: 'bold'
                }}>
                  *
                </div>
              )}
              {/* Dash placeholder */}
              {!otp[index] && (
                <div style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: '56px',
                  color: '#ddd',
                  pointerEvents: 'none'
                }}>
                  —
                </div>
              )}
            </div>
          ))}
        </div>

        {error && (
          <p style={{
            color: '#d32f2f',
            fontSize: '26px',
            marginBottom: '50px',
            fontWeight: '700',
            animation: 'shake 0.6s ease-in-out'
          }}>
            {error}
          </p>
        )}

        <button
          onClick={verifyOTP}
          disabled={loading || otp.join('').length !== 6}
          style={{
            width: '100%',
            padding: '50px',
            fontSize: '42px',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(to right, #d32f2f, #b71c1c)',
            border: 'none',
            borderRadius: '40px',
            cursor: (loading || otp.join('').length !== 6) ? 'not-allowed' : 'pointer',
            boxShadow: '0 35px 80px rgba(211, 47, 47, 0.6)',
            transition: 'all 0.5s ease'
          }}
          onMouseOver={(e) => {
            if (!loading && otp.join('').length === 6) {
              e.target.style.transform = 'translateY(-12px)';
              e.target.style.boxShadow = '0 45px 90px rgba(211, 47, 47, 0.7)';
            }
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 35px 80px rgba(211, 47, 47, 0.6)';
          }}
        >
          {loading ? 'Verifying...' : 'Verify & Continue'}
        </button>

        <p style={{
          marginTop: '80px',
          fontSize: '26px',
          color: '#d32f2f',
          cursor: 'pointer',
          transition: 'color 0.3s'
        }}
        onClick={() => navigate(-1)}
        onMouseOver={(e) => e.target.style.color = '#b71c1c'}
        onMouseOut={(e) => e.target.style.color = '#d32f2f'}
        >
          ← Didn't receive OTP? Resend or Change Number
        </p>
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-12px); }
          20%, 40%, 60%, 80% { transform: translateX(12px); }
        }
      `}</style>
    </div>
  );
}