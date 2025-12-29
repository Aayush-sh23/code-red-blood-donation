

import React, { useState, useEffect } from 'react';

const PatientDashboard = () => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [bloodGroup, setBloodGroup] = useState('');
  const [units, setUnits] = useState('');
  const [notification, setNotification] = useState('');
  const [username, setUsername] = useState('John Doe');
  const [location, setLocation] = useState('Mumbai, India');
  const [tempUsername, setTempUsername] = useState(username);
  const [tempLocation, setTempLocation] = useState(location);
  const [gender, setGender] = useState('male');

  // Random Fact & Thought
  const facts = [
    "An adult human has about 5 liters of blood in their body.",
    "Your blood makes up about 8% of your body weight.",
    "Red blood cells live for about 120 days before being replaced.",
    "One donation can save up to three lives.",
    "The rarest blood type is AB-negative."
  ];

  const thoughts = [
    "Your need today can become someone's miracle tomorrow.",
    "In every crisis, there is someone ready to help — stay hopeful.",
    "You are stronger than this moment. Help is on the way.",
    "Every drop of blood counts. Every life matters.",
    "Hope is the heartbeat of the soul."
  ];

  const [currentFact, setCurrentFact] = useState('');
  const [currentThought, setCurrentThought] = useState('');

  useEffect(() => {
    setCurrentFact(facts[Math.floor(Math.random() * facts.length)]);
    setCurrentThought(thoughts[Math.floor(Math.random() * thoughts.length)]);
  }, []);

  // Database simulation
  const databaseAvailability = {
    'O-': false,
    'AB-': false,
    'A-': true,
    'B-': false,
    'O+': true,
    'A+': true,
    'B+': true,
    'AB+': true
  };

  const handleBloodRequest = (e) => {
    e.preventDefault();
    setShowRequestForm(false);

    const available = databaseAvailability[bloodGroup] || false;

    if (available) {
      setNotification(`🩸 ${bloodGroup} Available! Nearest: City Blood Bank (2.5 km), Red Cross (4 km)`);
    } else {
      setNotification('Sorry, not available right now. We will notify you when it arrives.');
      setTimeout(() => setNotification(''), 3000);
    }

    setBloodGroup('');
    setUnits('');
  };
  

  const handleSaveProfile = () => {
    setUsername(tempUsername || 'Patient');
    setLocation(tempLocation || 'Unknown Location');
    setShowEditForm(false);
    setNotification('Profile updated successfully!');
    setTimeout(() => setNotification(''), 3000);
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
      <div
        style={{ position: 'absolute', top: '20px', right: '20px', zIndex: 30 }}
        onMouseEnter={() => setShowProfileMenu(true)}
        onMouseLeave={() => setShowProfileMenu(false)}
      >
        <img
          src={gender === 'male'
            ? "https://static.vecteezy.com/system/resources/previews/043/050/953/non_2x/man-with-glasses-cartoon-style-profile-avatar-picture-vector.jpg"
            : "https://t4.ftcdn.net/jpg/02/45/15/01/360_F_245150192_530WzV3oa3eoHwTAdo8V9DXvrOpR2h7x.jpg"}
          alt="Profile Bitmoji"
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            objectFit: 'cover',
            border: '4px solid #d32f2f',
            boxShadow: '0 8px 20px rgba(211,47,47,0.3)'
          }}
        />
        {showProfileMenu && (
          <div style={{
            position: 'absolute',
            top: '90px',
            right: '0',
            background: 'white',
            borderRadius: '16px',
            boxShadow: '0 15px 40px rgba(0,0,0,0.25)',
            width: '240px',
            padding: '16px 0'
          }}>
            <button onClick={() => setShowEditForm(true)} style={menuBtn}>✏️ Edit Profile</button>
            <button onClick={handleLogout} style={{...menuBtn, background: '#ff4d4d', color: 'white'}}>🚪 Logout</button>
          </div>
        )}
      </div>

      <h1 style={{ fontSize: 'clamp(40px, 6vw, 56px)', fontWeight: '900', color: '#d32f2f', textAlign: 'center', marginBottom: '20px' }}>
        Patient Dashboard
      </h1>
      <p style={{ textAlign: 'center', fontSize: '24px', color: '#555', marginBottom: '60px' }}>
        Welcome back, {username}! Stay strong ❤️
      </p>

      {/* Random Fact & Thought */}
      <div style={{ maxWidth: '1000px', margin: '0 auto 60px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div style={{ background: '#f0f8ff', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(25,118,210,0.1)', borderLeft: '6px solid #1976d2' }}>
          <h3 style={{ fontSize: '24px', color: '#1976d2', marginBottom: '15px' }}>🧠 Did You Know?</h3>
          <p style={{ fontSize: '20px', lineHeight: '1.6' }}>{currentFact}</p>
        </div>
        <div style={{ background: '#fff0f0', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(211,47,47,0.1)', borderLeft: '6px solid #d32f2f' }}>
          <h3 style={{ fontSize: '24px', color: '#d32f2f', marginBottom: '15px' }}>❤️ Message of Hope</h3>
          <p style={{ fontSize: '20px', lineHeight: '1.6', fontStyle: 'italic' }}>{currentThought}</p>
        </div>
      </div>

      {/* Hope GIF */}
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <img
          src="https://cdn.prod.website-files.com/5da60733afec9db1fb998273/63eeeb6e74143b75dcab6ff3_HealthFundraising_Blog_Header.gif"
          alt="Inspirational hope GIF"
          style={{ maxWidth: '600px', width: '90%', borderRadius: '24px', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}
        />
        <p style={{ fontSize: '22px', marginTop: '30px', fontStyle: 'italic', color: '#777' }}>
          Your strength inspires us all. Help is coming.
        </p>
      </div>

      {/* Cards */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
        <div style={cardStyle}>
          <h2 style={cardTitle}>Need Blood Urgently?</h2>
          <button onClick={() => setShowRequestForm(true)} style={bigBtn}>Request Blood Now</button>
        </div>

        <div style={cardStyle}>
          <h2 style={cardTitle}>Request History</h2>
          <p style={{ fontSize: '20px', color: '#777' }}>No requests yet</p>
        </div>

        <div style={cardStyle}>
          <h2 style={cardTitle}>Words of Hope</h2>
          <blockquote style={{ fontSize: '20px', fontStyle: 'italic', color: '#555', lineHeight: '1.8' }}>
            "One pint of blood can save three lives."<br />
            "You are stronger than you know."
          </blockquote>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditForm && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <h2 style={{ fontSize: '36px', color: '#d32f2f', marginBottom: '30px' }}>Edit Profile</h2>
            <input value={tempUsername} onChange={(e) => setTempUsername(e.target.value)} placeholder="Your Name" style={inputStyle} />
            <input value={tempLocation} onChange={(e) => setTempLocation(e.target.value)} placeholder="Your Location" style={inputStyle} />
            <button onClick={handleSaveProfile} style={bigBtn}>Save Changes</button>
            <button onClick={() => setShowEditForm(false)} style={cancelBtn}>Cancel</button>
          </div>
        </div>
      )}

      {/* Blood Request Modal */}
      {showRequestForm && (
        <div style={modalOverlay}>
          <div style={modalContent}>
            <h2 style={{ fontSize: '36px', color: '#d32f2f', marginBottom: '30px' }}>Blood Request</h2>
            <form onSubmit={handleBloodRequest}>
              <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} required style={inputStyle}>
                <option value="" disabled>Select Blood Group</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg}>{bg}</option>)}
              </select>
              <input type="number" placeholder="Units Needed" value={units} onChange={(e) => setUnits(e.target.value)} required min="1" style={inputStyle} />
              <button type="submit" style={bigBtn}>Submit Request</button>
              <button type="button" onClick={() => setShowRequestForm(false)} style={cancelBtn}>Cancel</button>
            </form>
          </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: notification.includes('Available') ? '#4caf50' : '#ff4d4d',
          color: 'white',
          padding: '24px 48px',
          borderRadius: '24px',
          fontSize: '22px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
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

export default PatientDashboard;