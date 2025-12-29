
import React, { useState, useEffect } from 'react';

const DonorDashboard = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAppointmentForm, setShowAppointmentForm] = useState(false);
  const [bloodGroup, setBloodGroup] = useState('');
  const [city, setCity] = useState('');
  const [nearbyResults, setNearbyResults] = useState([]);
  const [notification, setNotification] = useState('');
  const [username, setUsername] = useState('Amit Sharma');
  const [userLocation, setUserLocation] = useState('Mumbai, India');
  const [tempUsername, setTempUsername] = useState(username);
  const [tempLocation, setTempLocation] = useState(userLocation);
  const [appointments, setAppointments] = useState([
    { id: 1, date: '15 Dec 2025', hospital: 'City Blood Bank', status: 'Pending' },
    { id: 2, date: '20 Nov 2025', hospital: 'Red Cross Center', status: 'Completed' }
  ]);
  const [gender, setGender] = useState('male');

  // Random Facts & Thoughts
  const humanBodyFacts = [
    "An adult human body has 206 bones, but babies are born with around 270!",
    "Your heart beats about 100,000 times a day — that's 35 million times a year!",
    "The human body contains enough iron to make a small nail.",
    "You produce about 1.7 liters of saliva every day.",
    "The strongest muscle in the human body is the masseter (jaw muscle).",
    "Your blood vessels could circle the Earth 2.5 times if laid end to end.",
    "The human nose can detect over 1 trillion different scents.",
    "You lose about 50-100 hairs from your head every day — totally normal!"
  ];

  const humanityThoughts = [
    "One donation can save up to three lives. You are a hero in someone's story.",
    "Kindness is the only investment that never fails.",
    "In a world where you can be anything, be a blood donor.",
    "The best way to find yourself is to lose yourself in the service of others.",
    "No act of kindness, no matter how small, is ever wasted.",
    "We rise by lifting others.",
    "Your blood can give someone a tomorrow they thought they'd never see.",
    "Be the reason someone smiles today — or lives tomorrow."
  ];

  const [currentFact, setCurrentFact] = useState('');
  const [currentThought, setCurrentThought] = useState('');

  useEffect(() => {
    setCurrentFact(humanBodyFacts[Math.floor(Math.random() * humanBodyFacts.length)]);
    setCurrentThought(humanityThoughts[Math.floor(Math.random() * humanityThoughts.length)]);
  }, []);

  const handleSaveProfile = () => {
    setUsername(tempUsername || 'Donor');
    setUserLocation(tempLocation || 'Unknown Location');
    setShowEditProfile(false);
    setNotification('Profile updated successfully!');
    setTimeout(() => setNotification(''), 3000);
  };

  const handleBookAppointment = (e) => {
    e.preventDefault();
    const fakeResults = [
      { name: 'City Blood Bank', address: 'Main Road, ' + city },
      { name: 'Red Cross Center', address: 'Central Hospital, ' + city },
      { name: 'Apollo Blood Bank', address: 'Near Railway Station, ' + city },
      { name: 'Life Care Blood Bank', address: 'Sector 15, ' + city },
      { name: 'Sankalp Blood Center', address: 'Old City, ' + city }
    ];
    setNearbyResults(fakeResults);
    setShowAppointmentForm(false);
    setNotification('Top 5 nearby blood banks found!');
    setTimeout(() => setNotification(''), 4000);
  };

  const handleBookHere = (hospitalName) => {
    const newAppt = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-GB'),
      hospital: hospitalName,
      status: 'Pending'
    };
    setAppointments([newAppt, ...appointments]);
    setNotification(`Appointment requested at ${hospitalName}! Waiting for confirmation.`);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleLogout = () => {
    window.location.href = '/';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #fff9f9, #ffffff)',
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      color: '#333',
      padding: '40px 20px',
      position: 'relative'
    }}>
      {/* Bitmoji Corner */}
      <div style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer', zIndex: 30 }}
        onMouseEnter={() => setShowProfileMenu(true)}
        onMouseLeave={() => setShowProfileMenu(false)}>
        <img
          src={gender === 'male'
            ? "https://static.vecteezy.com/system/resources/previews/043/050/953/non_2x/man-with-glasses-cartoon-style-profile-avatar-picture-vector.jpg"
            : "https://t4.ftcdn.net/jpg/02/45/15/01/360_F_245151501_5GQA4mF6NtNTVCa8jxbBnYcZuzFHl2oy.jpg"}
          alt="Profile"
          style={{ width: '80px', height: '80px', borderRadius: '50%', border: '4px solid #d32f2f', boxShadow: '0 8px 20px rgba(211,47,47,0.3)' }}
        />
        {showProfileMenu && (
          <div style={{ position: 'absolute', top: '90px', right: '0', background: 'white', borderRadius: '16px', boxShadow: '0 15px 40px rgba(0,0,0,0.25)', width: '240px', padding: '16px 0' }}>
            <button onClick={() => setShowEditProfile(true)} style={menuBtn}>✏️ Edit Profile</button>
            <button onClick={handleLogout} style={{...menuBtn, background: '#ff4d4d', color: 'white'}}>🚪 Logout</button>
          </div>
        )}
      </div>

      <h1 style={{ fontSize: 'clamp(40px, 6vw, 56px)', fontWeight: '900', color: '#d32f2f', textAlign: 'center', marginBottom: '20px' }}>
        Donor Dashboard
      </h1>
      <p style={{ textAlign: 'center', fontSize: '24px', color: '#555', marginBottom: '60px' }}>
        Welcome back, {username}! Thank you for being a lifesaver ❤️
      </p>

      {/* Random Fact & Thought */}
      <div style={{ maxWidth: '900px', margin: '0 auto 60px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div style={{ background: '#fff3f3', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(211,47,47,0.1)', borderLeft: '6px solid #d32f2f' }}>
          <h3 style={{ fontSize: '24px', color: '#d32f2f', marginBottom: '15px' }}>🧠 Did You Know?</h3>
          <p style={{ fontSize: '20px', lineHeight: '1.6' }}>{currentFact}</p>
        </div>
        <div style={{ background: '#f3fff3', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,128,0,0.1)', borderLeft: '6px solid #4caf50' }}>
          <h3 style={{ fontSize: '24px', color: '#4caf50', marginBottom: '15px' }}>❤️ Thought of the Day</h3>
          <p style={{ fontSize: '20px', lineHeight: '1.6', fontStyle: 'italic' }}>{currentThought}</p>
        </div>
      </div>

      {/* Cards */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
        <div style={cardStyle}>
          <h2 style={cardTitle}>Book Appointment</h2>
          <p>Schedule your next donation</p>
          <button onClick={() => setShowAppointmentForm(true)} style={bigBtn}>Book Now</button>
        </div>

        <div style={cardStyle}>
          <h2 style={cardTitle}>Locate Nearby</h2>
          <p>Find blood banks around you</p>
          <button onClick={() => setNotification('Real-time locate feature coming soon!')} style={bigBtn}>Locate Now</button>
        </div>

        <div style={cardStyle}>
          <h2 style={cardTitle}>Donation History</h2>
          {appointments.length === 0 ? <p>No appointments yet</p> : (
            appointments.map(appt => (
              <div key={appt.id} style={{ margin: '15px 0', padding: '15px', background: '#f8f9fa', borderRadius: '12px' }}>
                <p><strong>{appt.date}</strong> - {appt.hospital}</p>
                <p>Status: <span style={{ color: appt.status === 'Completed' ? '#4caf50' : '#ff9800' }}>{appt.status}</span></p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditProfile && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <h2 style={{ fontSize: '36px', color: '#d32f2f', marginBottom: '30px' }}>Edit Profile</h2>
            <input value={tempUsername} onChange={(e) => setTempUsername(e.target.value)} placeholder="Your Name" style={inputStyle} />
            <input value={tempLocation} onChange={(e) => setTempLocation(e.target.value)} placeholder="Your Location" style={inputStyle} />
            <button onClick={handleSaveProfile} style={bigBtn}>Save Changes</button>
            <button onClick={() => setShowEditProfile(false)} style={cancelBtn}>Cancel</button>
          </div>
        </div>
      )}

      {/* Appointment Form */}
      {showAppointmentForm && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <h2 style={{ fontSize: '36px', color: '#d32f2f', marginBottom: '30px' }}>Book Appointment</h2>
            <form onSubmit={handleBookAppointment}>
              <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} style={inputStyle}>
                <option value="" disabled>Your Blood Group (Optional)</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg}>{bg}</option>)}
              </select>
              <input type="text" placeholder="City/Area" value={city} onChange={(e) => setCity(e.target.value)} required style={inputStyle} />
              <button type="submit" style={bigBtn}>Find Blood Banks</button>
              <button type="button" onClick={() => setShowAppointmentForm(false)} style={cancelBtn}>Cancel</button>
            </form>
          </div>
        </div>
      )}

      {/* Results */}
      {nearbyResults.length > 0 && (
        <div style={{ maxWidth: '900px', margin: '60px auto', padding: '40px', background: 'white', borderRadius: '24px', boxShadow: '0 15px 40px rgba(0,0,0,0.1)' }}>
          <h2 style={cardTitle}>Nearby Blood Banks</h2>
          <ul style={{ textAlign: 'left', fontSize: '20px', lineHeight: '2.2' }}>
            {nearbyResults.map((bank, i) => (
              <li key={i}>
                <strong>{bank.name}</strong><br />
                {bank.address}
                <button onClick={() => handleBookHere(bank.name)} style={{ marginLeft: '20px', padding: '8px 16px', background: '#4caf50', color: 'white', border: 'none', borderRadius: '8px' }}>
                  Book Here
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: notification.includes('Error') ? '#ff4d4d' : '#4caf50',
          color: 'white',
          padding: '20px 40px',
          borderRadius: '20px',
          fontSize: '20px',
          boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
          zIndex: 100
        }}>
          {notification}
        </div>
      )}
    </div>
  );
};

/* Styles */
const cardStyle = { background: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 15px 40px rgba(0,0,0,0.1)', textAlign: 'center' };
const cardTitle = { fontSize: '28px', color: '#d32f2f', marginBottom: '20px' };
const bigBtn = { padding: '18px 40px', fontSize: '22px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '16px', cursor: 'pointer' };
const cancelBtn = { width: '100%', padding: '18px', marginTop: '16px', background: '#f0f0f0', border: 'none', borderRadius: '16px', fontSize: '20px', cursor: 'pointer' };
const inputStyle = { width: '100%', padding: '20px', fontSize: '20px', borderRadius: '16px', border: '2px solid #ddd', marginBottom: '20px' };
const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 };
const modalContent = { background: 'white', padding: '50px 40px', borderRadius: '28px', maxWidth: '500px', width: '90%', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', textAlign: 'center' };
const menuBtn = { width: '100%', padding: '16px 24px', background: 'none', border: 'none', textAlign: 'left', fontSize: '18px', cursor: 'pointer', color: '#333' };

export default DonorDashboard;