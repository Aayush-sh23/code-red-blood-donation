import { useState } from 'react';
import axios from 'axios';

export default function CreateEmergencyRequest() {
  const [bloodGroup, setBloodGroup] = useState('A+');
  const [quantity, setQuantity] = useState('');
  const [urgency, setUrgency] = useState('critical');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      setLat(pos.coords.latitude.toFixed(6));
      setLng(pos.coords.longitude.toFixed(6));
    });
  };

  const sendRequest = async () => {
    if (!quantity || !lat || !lng) return alert('Fill all fields');

    setLoading(true);
    try {
      await axios.post('http://localhost:5000/api/request/create', {
        bloodGroup, quantity, urgency, location: { lat, lng }
      }, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      alert('Emergency request sent!');
    } catch (err) {
      alert('Error');
    }
    setLoading(false);
  };

  const mapUrl = lat && lng 
    ? `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=15&size=600x400&markers=${lat},${lng},red-pushpin`
    : 'https://via.placeholder.com/600x400?text=Map+Preview';

  return (
    <div style={{ minHeight: '100vh', background: '#fff', padding: '40px', textAlign: 'center' }}>
      <h1 style={{ fontSize: '60px', color: '#d32f2f', marginBottom: '40px' }}>
        Create Emergency Request
      </h1>

      <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value)} style={{ padding: '20px', fontSize: '24px', width: '100%', maxWidth: '400px', marginBottom: '30px', borderRadius: '20px', border: '4px solid #d32f2f' }}>
        <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
        <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
      </select>

      <input placeholder="Quantity (units)" value={quantity} onChange={e => setQuantity(e.target.value)} style={{ padding: '20px', fontSize: '24px', width: '100%', maxWidth: '400px', marginBottom: '30px', borderRadius: '20px', border: '4px solid #d32f2f' }} />

      <select value={urgency} onChange={e => setUrgency(e.target.value)} style={{ padding: '20px', fontSize: '24px', width: '100%', maxWidth: '400px', marginBottom: '30px', borderRadius: '20px', border: '4px solid #d32f2f' }}>
        <option value="critical">Critical</option>
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <button onClick={getCurrentLocation} style={{ padding: '20px 40px', fontSize: '24px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '20px', marginBottom: '30px' }}>
        Use Current Location
      </button>

      <div style={{ marginBottom: '40px' }}>
        <img src={mapUrl} alt="Location Preview" style={{ width: '100%', maxWidth: '600px', borderRadius: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }} />
      </div>

      <button onClick={sendRequest} disabled={loading} style={{ padding: '30px 80px', fontSize: '36px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '30px', cursor: 'pointer' }}>
        {loading ? 'Sending...' : 'Send Request'}
      </button>
    </div>
  );
}