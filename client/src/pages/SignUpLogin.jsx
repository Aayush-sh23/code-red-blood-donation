
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function SignUpLogin() {
  const { role } = useParams(); // <-- Yeh line important – :role from URL
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(false);
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [age, setAge] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (mobile.length !== 10) {
      setError('Please enter valid 10-digit mobile number');
      return;
    }

    if (!isLogin) {
      if (role === 'donor' && (!name || !bloodGroup || !age)) {
        setError('Please fill all fields');
        return;
      }
      if (role === 'hospital' && (!hospitalName || !contactPerson || !city)) {
        setError('Please fill all fields');
        return;
      }
    }

    setLoading(true);
    setError('');
    try {
      const payload = {
        mobile: '+91' + mobile,
        role
      };

      if (!isLogin) {
        if (role === 'donor') {
          payload.extraData = { name, bloodGroup, age: parseInt(age) };
        } else if (role === 'hospital') {
          payload.extraData = { hospitalName, contactPerson, city };
        }
      }

      await axios.post('http://localhost:5000/api/auth/send-otp', payload);

      navigate('/otp', {
        state: {
          mobile: '+91' + mobile,
          role,
          isLogin
        }
      });
    } catch (err) {
      setError('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    const titles = {
      patient: 'Patient Registration',
      donor: 'Donor Registration',
      hospital: 'Hospital Registration'
    };
    return isLogin ? titles[role]?.replace('Registration', 'Login') || 'Login' : titles[role] || 'Registration';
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
        padding: '100px 80px',
        borderRadius: '48px',
        boxShadow: '0 40px 100px rgba(211, 47, 47, 0.28)',
        width: '100%',
        maxWidth: '700px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '68px',
          fontWeight: '900',
          color: '#d32f2f',
          marginBottom: '40px'
        }}>
          {getTitle()}
        </h2>

        <p style={{
          fontSize: '28px',
          color: '#555',
          marginBottom: '80px'
        }}>
          {isLogin ? 'Login with mobile OTP' : 'Fill details to register'}
        </p>

        {/* Donor Fields */}
        {role === 'donor' && !isLogin && (
          <>
            <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
            <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} style={inputStyle}>
              <option value="">Select Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <option key={bg}>{bg}</option>)}
            </select>
            <input type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} style={inputStyle} />
          </>
        )}

        {/* Hospital Fields */}
        {role === 'hospital' && !isLogin && (
          <>
            <input placeholder="Hospital Name" value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} style={inputStyle} />
            <input placeholder="Contact Person Name" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} style={inputStyle} />
            <input placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} style={inputStyle} />
          </>
        )}

        {/* Patient: No extra fields */}

        {/* Mobile Field */}
        <div style={{ margin: '60px 0' }}>
          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
            style={inputStyle}
          />
        </div>

        {error && <p style={{ color: '#d32f2f', fontSize: '24px', marginBottom: '40px' }}>{error}</p>}

        <button onClick={handleSubmit} disabled={loading} style={submitButtonStyle}>
          {loading ? 'Sending...' : (isLogin ? 'Login with OTP' : 'Send OTP')}
        </button>

        <p style={{ marginTop: '70px', fontSize: '28px', color: '#555' }}>
          {isLogin ? "New user?" : "Already registered?"}{' '}
          <span onClick={() => setIsLogin(!isLogin)} style={{ color: '#d32f2f', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}>
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '38px',
  fontSize: '30px',
  border: 'none',
  borderRadius: '32px',
  backgroundColor: '#fff5f5',
  boxShadow: 'inset 0 0 0 6px #e57373',
  outline: 'none',
  textAlign: 'center',
  marginBottom: '50px',
  transition: 'all 0.3s'
};

const submitButtonStyle = {
  width: '100%',
  padding: '40px',
  fontSize: '38px',
  fontWeight: 'bold',
  color: 'white',
  background: 'linear-gradient(to right, #d32f2f, #b71c1c)',
  border: 'none',
  borderRadius: '32px',
  cursor: 'pointer',
  boxShadow: '0 30px 70px rgba(211, 47, 47, 0.5)',
  transition: 'all 0.4s'
};