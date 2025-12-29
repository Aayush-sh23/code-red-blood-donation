
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function HospitalProfile() {
  const [hospitalName, setHospitalName] = useState('');
  const [contact, setContact] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLat(position.coords.latitude.toFixed(6));
          setLng(position.coords.longitude.toFixed(6));
          alert('Current location captured successfully!');
        },
        () => alert('Location access denied. Enter manually.')
      );
    } else {
      alert('Geolocation not supported in your browser.');
    }
  };

  const saveProfile = async () => {
    if (!hospitalName || !contact || !lat || !lng) {
      alert('Please fill all fields and capture location');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/hospital/profile', {
        name: hospitalName,
        contact,
        location: { lat: parseFloat(lat), lng: parseFloat(lng) }
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      alert('Hospital profile saved successfully! 🩸');
      navigate('/hospital/dashboard');
    } catch (err) {
      console.error(err);
      alert('Error saving profile. Check console.');
    } finally {
      setLoading(false);
    }
  };

  // Working Static Map Preview (Mapbox – reliable & beautiful)
  const mapUrl = lat && lng
    ? `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/pin-l-hospital+ff0000(${lng},${lat})/${lng},${lat},14/800x500?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw`
    : 'https://via.placeholder.com/800x500?text=Map+Preview+After+Location+Capture';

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
        maxWidth: '900px',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '68px',
          fontWeight: '900',
          color: '#d32f2f',
          marginBottom: '40px'
        }}>
          Hospital Profile
        </h2>

        <p style={{
          fontSize: '28px',
          color: '#555',
          marginBottom: '80px'
        }}>
          Complete your hospital details to start receiving donor matches
        </p>

        {/* Hospital Name */}
        <div style={{ marginBottom: '60px' }}>
          <input
            type="text"
            placeholder="Hospital Name"
            value={hospitalName}
            onChange={(e) => setHospitalName(e.target.value)}
            style={inputStyle}
          />
        </div>

        {/* Contact Number */}
        <div style={{ marginBottom: '80px' }}>
          <input
            type="tel"
            placeholder="Contact Number"
            value={contact}
            onChange={(e) => setContact(e.target.value.replace(/\D/g, '').slice(0, 15))}
            style={inputStyle}
          />
        </div>

        {/* Location Section */}
        <div style={{ marginBottom: '80px' }}>
          <p style={{
            fontSize: '28px',
            color: '#555',
            marginBottom: '30px',
            fontWeight: '600'
          }}>
            Select Hospital Location
          </p>

          <button
            onClick={getCurrentLocation}
            style={{
              padding: '30px 60px',
              fontSize: '32px',
              background: '#d32f2f',
              color: 'white',
              border: 'none',
              borderRadius: '32px',
              cursor: 'pointer',
              boxShadow: '0 20px 50px rgba(211, 47, 47, 0.4)',
              marginBottom: '40px',
              transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-6px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            📍 Use Current Location
          </button>

          {lat && lng && (
            <>
              <p style={{
                fontSize: '26px',
                color: '#28a745',
                marginBottom: '30px',
                fontWeight: '600'
              }}>
                ✓ Location Captured: {lat}, {lng}
              </p>

              <img
                src={mapUrl}
                alt="Hospital Location Preview"
                style={{
                  width: '100%',
                  maxWidth: '800px',
                  borderRadius: '40px',
                  boxShadow: '0 30px 80px rgba(211, 47, 47, 0.3)'
                }}
              />
            </>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={saveProfile}
          disabled={loading}
          style={{
            width: '100%',
            padding: '45px',
            fontSize: '40px',
            fontWeight: 'bold',
            color: 'white',
            background: 'linear-gradient(to right, #d32f2f, #b71c1c)',
            border: 'none',
            borderRadius: '36px',
            cursor: loading ? 'not-allowed' : 'pointer',
            boxShadow: '0 30px 80px rgba(211, 47, 47, 0.5)',
            transition: 'all 0.4s'
          }}
          onMouseOver={(e) => {
            if (!loading) e.target.style.transform = 'translateY(-10px)';
          }}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          {loading ? 'Saving Profile...' : 'Save Profile & Continue'}
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '40px',
  fontSize: '32px',
  border: 'none',
  borderRadius: '32px',
  backgroundColor: '#fff5f5',
  boxShadow: 'inset 0 0 0 6px #e57373',
  outline: 'none',
  textAlign: 'center',
  transition: 'all 0.3s'
};