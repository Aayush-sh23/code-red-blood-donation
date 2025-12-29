
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function AuthForm() {
  const { role } = useParams(); // patient, donor, hospital
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    bloodGroup: '',
    age: '',
    hospitalName: '',
    contactPerson: '',
    city: '',
    mobile: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const { mobile } = formData;
    if (mobile.length !== 10) {
      setError('Please enter valid 10-digit mobile number');
      return;
    }

    // Role-based validation
    if (role === 'donor' && (!formData.name || !formData.bloodGroup || !formData.age)) {
      setError('Please fill all fields');
      return;
    }
    if (role === 'hospital' && (!formData.hospitalName || !formData.contactPerson || !formData.city)) {
      setError('Please fill all fields');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/auth/send-otp', {
        mobile: '+91' + mobile,
        role,
        extraData: formData
      });

      navigate('/otp', { state: { mobile: '+91' + mobile, role, formData } });
    } catch (err) {
      setError('Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const getTitle = () => {
    if (role === 'patient') return 'Patient Registration';
    if (role === 'donor') return 'Donor Registration';
    if (role === 'hospital') return 'Hospital Registration';
    return 'Registration';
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

        {/* Donor Specific Fields */}
        {role === 'donor' && (
          <>
            <input name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} style={inputStyle} />
            <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} style={inputStyle}>
              <option value="">Select Blood Group</option>
              {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => <option key={bg}>{bg}</option>)}
            </select>
            <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} style={inputStyle} />
          </>
        )}

        {/* Hospital Specific Fields */}
        {role === 'hospital' && (
          <>
            <input name="hospitalName" placeholder="Hospital Name" value={formData.hospitalName} onChange={handleChange} style={inputStyle} />
            <input name="contactPerson" placeholder="Contact Person Name" value={formData.contactPerson} onChange={handleChange} style={inputStyle} />
            <input name="city" placeholder="City" value={formData.city} onChange={handleChange} style={inputStyle} />
          </>
        )}

        {/* Patient: No extra fields */}

        {/* Mobile Field - Common */}
        <div style={{ margin: '60px 0' }}>
          <input
            name="mobile"
            type="tel"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        {error && <p style={{ color: '#d32f2f', fontSize: '24px', marginBottom: '40px' }}>{error}</p>}

        <button onClick={handleSubmit} disabled={loading} style={submitButtonStyle}>
          {loading ? 'Sending OTP...' : 'Send OTP'}
        </button>

        <p style={{ marginTop: '60px', fontSize: '24px', color: '#d32f2f', cursor: 'pointer' }} onClick={() => navigate('/')}>
          ← Back to Home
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