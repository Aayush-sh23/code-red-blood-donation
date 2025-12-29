
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function DonorProfile() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('A+');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLat(position.coords.latitude.toFixed(6));
        setLng(position.coords.longitude.toFixed(6));
        alert('Current location captured!');
      }, () => {
        alert('Location access denied. Enter manually.');
      });
    } else {
      alert('Geolocation not supported.');
    }
  };

  const saveProfile = async () => {
    if (!name || !age || !lat || !lng) {
      alert('Please fill all fields and capture location');
      return;
    }

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/donor/profile', {
        name,
        age: parseInt(age),
        bloodGroup,
        location: { lat: parseFloat(lat), lng: parseFloat(lng) }
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      alert('Donor profile saved successfully!');
      navigate('/donor/dashboard');
    } catch (err) {
      alert('Error saving profile');
    } finally {
      setLoading(false);
    }
  };

  const mapUrl = lat && lng 
    ? `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=15&size=700x400&maptype=mapnik&markers=${lat},${lng},red-pushpin`
    : 'https://via.placeholder.com/700x400?text=Map+Preview+After+Location+Capture';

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
        maxWidth: '800px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '68px',
          fontWeight: '900',
          color: '#d32f2f',
          marginBottom: '40px'
        }}>
          Complete Donor Profile
        </h2>

        <p style={{
          fontSize: '28px',
          color: '#555',
          marginBottom: '80px'
        }}>
          Fill your details to become a lifesaver
        </p>

        {/* Name */}
        <div style={{ marginBottom: '50px' }}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Age & Blood Group Row */}
        <div style={{ display: 'flex', gap: '40px', marginBottom: '50px' }}>
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={{ ...inputStyle, flex: 1 }}
          />
          <select
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
            style={{ ...inputStyle, flex: 1 }}
          >
            {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
              <option key={bg} value={bg}>{bg}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div style={{ marginBottom: '60px' }}>
          <button
            onClick={getCurrentLocation}
            style={{
              padding: '30px 60px',
              fontSize: '32px',
              backgroundColor: '#d32f2f',
              color: 'white',
              border: 'none',
              borderRadius: '30px',
              cursor: 'pointer',
              boxShadow: '0 20px 50px rgba(211, 47, 47, 0.4)',
              marginBottom: '40px'
            }}
          >
            📍 Use My Current Location
          </button>

          {lat && lng && (
            <div>
              <p style={{ fontSize: '26px', color: '#28a745', marginBottom: '30px', fontWeight: '600' }}>
                ✓ Location Captured: Lat {lat}, Lng {lng}
              </p>
              <img
                src={mapUrl}
                alt="Your Location Preview"
                style={{
                  width: '100%',
                  maxWidth: '700px',
                  borderRadius: '32px',
                  boxShadow: '0 20px 50px rgba(211, 47, 47, 0.3)'
                }}
              />
            </div>
          )}
        </div>

        <button
          onClick={saveProfile}
          disabled={loading}
          style={{
            width: '100%',
            padding: '40px',
            fontSize: '38px',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(to right, #d32f2f, #b71c1c)',
            border: 'none',
            borderRadius: '32px',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 30px 70px rgba(211, 47, 47, 0.5)',
            transition: 'all 0.4s'
          }}
        >
          {loading ? 'Saving Profile...' : 'Save & Go to Dashboard'}
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: '38px',
  fontSize: '30px',
  border: 'none',
  borderRadius: '32px',
  backgroundColor: '#fff5f5',
  boxShadow: 'inset 0 0 0 6px #e57373',
  outline: 'none',
  textAlign: 'center',
  transition: 'all 0.3s'
};