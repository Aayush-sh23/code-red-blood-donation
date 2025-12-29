import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function HospitalRegistration() {
  const [isLogin, setIsLogin] = useState(false);
  const [hospitalName, setHospitalName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [city, setCity] = useState('');
  const [mobile, setMobile] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (isLogin) {
      if (!mobile) return alert('Enter mobile number');
    } else {
      if (!hospitalName || !contactPerson || !city || !mobile) return alert('Fill all fields');
    }

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/auth/send-otp', {
        mobile: '+91' + mobile,
        role: 'hospital',
        hospitalData: isLogin ? null : { hospitalName, contactPerson, city }
      });

      navigate('/otp', { state: { mobile: '+91' + mobile, role: 'hospital' } });
    } catch (err) {
      alert('Failed to send OTP');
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
      padding: '30px 20px',
      fontFamily: '"Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '80px 60px',
        borderRadius: '40px',
        boxShadow: '0 30px 80px rgba(211, 47, 47, 0.25)',
        width: '100%',
        maxWidth: '600px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '60px',
          fontWeight: '900',
          color: '#d32f2f',
          marginBottom: '30px'
        }}>
          {isLogin ? 'Hospital Login' : 'Hospital Registration'}
        </h2>

        <p style={{
          fontSize: '26px',
          color: '#555',
          marginBottom: '60px'
        }}>
          {isLogin ? 'Login with mobile OTP' : 'Fill details to receive OTP'}
        </p>

        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Hospital Name"
              value={hospitalName}
              onChange={(e) => setHospitalName(e.target.value)}
              style={{
                width: '100%',
                padding: '32px',
                fontSize: '28px',
                border: 'none',
                borderRadius: '28px',
                backgroundColor: '#fff5f5',
                boxShadow: 'inset 0 0 0 5px #e57373',
                outline: 'none',
                textAlign: 'center',
                marginBottom: '30px'
              }}
              onFocus={(e) => e.target.style.boxShadow = 'inset 0 0 0 6px #d32f2f'}
              onBlur={(e) => e.target.style.boxShadow = 'inset 0 0 0 5px #e57373'}
            />

            <input
              type="text"
              placeholder="Contact Person Name"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              style={{
                width: '100%',
                padding: '32px',
                fontSize: '28px',
                border: 'none',
                borderRadius: '28px',
                backgroundColor: '#fff5f5',
                boxShadow: 'inset 0 0 0 5px #e57373',
                outline: 'none',
                textAlign: 'center',
                marginBottom: '30px'
              }}
              onFocus={(e) => e.target.style.boxShadow = 'inset 0 0 0 6px #d32f2f'}
              onBlur={(e) => e.target.style.boxShadow = 'inset 0 0 0 5px #e57373'}
            />

            <input
              type="text"
              placeholder="Hospital Location (City)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              style={{
                width: '100%',
                padding: '32px',
                fontSize: '28px',
                border: 'none',
                borderRadius: '28px',
                backgroundColor: '#fff5f5',
                boxShadow: 'inset 0 0 0 5px #e57373',
                outline: 'none',
                textAlign: 'center',
                marginBottom: '30px'
              }}
              onFocus={(e) => e.target.style.boxShadow = 'inset 0 0 0 6px #d32f2f'}
              onBlur={(e) => e.target.style.boxShadow = 'inset 0 0 0 5px #e57373'}
            />
          </>
        )}

        <div style={{ marginBottom: '50px' }}>
          <input
            type="tel"
            placeholder="+91"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
            style={{
              width: '100%',
              padding: '32px',
              fontSize: '28px',
              border: 'none',
              borderRadius: '28px',
              backgroundColor: '#fff5f5',
              boxShadow: 'inset 0 0 0 5px #e57373',
              outline: 'none',
              textAlign: 'center'
            }}
            onFocus={(e) => e.target.style.boxShadow = 'inset 0 0 0 6px #d32f2f'}
            onBlur={(e) => e.target.style.boxShadow = 'inset 0 0 0 5px #e57373'}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: '100%',
            padding: '35px',
            fontSize: '36px',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(to right, #d32f2f, #b71c1c)',
            border: 'none',
            borderRadius: '30px',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 25px 60px rgba(211, 47, 47, 0.5)',
            transition: 'all 0.4s',
            marginBottom: '40px'
          }}
        >
          {loading ? 'Sending...' : 'Send OTP'}
        </button>

        <p style={{
          fontSize: '26px',
          color: '#555'
        }}>
          {isLogin ? "Don't have an account?" : "Already registered?"}{' '}
          <span
            onClick={() => setIsLogin(!isLogin)}
            style={{
              color: '#d32f2f',
              fontWeight: 'bold',
              cursor: 'pointer',
              textDecoration: 'underline'
            }}
          >
            {isLogin ? 'Register' : 'Login'}
          </span>
        </p>

        <p style={{
          marginTop: '40px',
          fontSize: '22px',
          color: '#d32f2f',
          cursor: 'pointer'
        }}
        onClick={() => navigate('/')}
        >
          ← Back to Home
        </p>
      </div>
    </div>
  );
}