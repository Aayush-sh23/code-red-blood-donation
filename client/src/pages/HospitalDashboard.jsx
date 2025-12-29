
// import React, { useState, useEffect } from 'react';

// const HospitalDashboard = () => {
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [showEditProfile, setShowEditProfile] = useState(false);
//   const [showStockModal, setShowStockModal] = useState(false);
//   const [showEmergencyForm, setShowEmergencyForm] = useState(false);
//   const [hospitalName, setHospitalName] = useState('City General Hospital');
//   const [hospitalLocation, setHospitalLocation] = useState('Mumbai, Maharashtra');
//   const [tempName, setTempName] = useState(hospitalName);
//   const [tempLocation, setTempLocation] = useState(hospitalLocation);
//   const [notification, setNotification] = useState('');
  
//   // Blood Stock State
//   const [bloodStock, setBloodStock] = useState({
//     'A+': 25, 'A-': 8, 'B+': 18, 'B-': 5,
//     'AB+': 12, 'AB-': 3, 'O+': 30, 'O-': 4
//   });
//   const [editingGroup, setEditingGroup] = useState('');
//   const [newUnits, setNewUnits] = useState('');

//   // Emergency Request
//   const [emergencyBloodGroup, setEmergencyBloodGroup] = useState('');
//   const [emergencyUnits, setEmergencyUnits] = useState('');
//   const [urgency, setUrgency] = useState('Medium');

//   // Active Emergencies
//   const [activeEmergencies, setActiveEmergencies] = useState([
//     { id: 1, blood: 'O-', units: 3, urgency: 'Critical', status: 'Donors Contacted' },
//     { id: 2, blood: 'A+', units: 2, urgency: 'Medium', status: 'Pending' }
//   ]);

//   // Random Fact & Thought
//   const facts = [
//     "The human body contains nearly 60% water.",
//     "Your brain uses 20% of your body's energy.",
//     "Red blood cells live for about 120 days.",
//     "The average adult heart pumps 2,000 gallons of blood per day."
//   ];
//   const thoughts = [
//     "Every unit of blood can save up to three lives.",
//     "Hospitals like yours are the bridge between donors and patients.",
//     "Your work turns hope into reality.",
//     "In emergencies, you are the calm in the storm."
//   ];
//   const [currentFact, setCurrentFact] = useState('');
//   const [currentThought, setCurrentThought] = useState('');

//   useEffect(() => {
//     setCurrentFact(facts[Math.floor(Math.random() * facts.length)]);
//     setCurrentThought(thoughts[Math.floor(Math.random() * thoughts.length)]);
//   }, []);

//   const handleUpdateStock = () => {
//     if (newUnits && editingGroup) {
//       setBloodStock({ ...bloodStock, [editingGroup]: parseInt(newUnits) });
//       setNotification(`Updated ${editingGroup} stock to ${newUnits} units`);
//       setTimeout(() => setNotification(''), 3000);
//       setShowStockModal(false);
//       setNewUnits('');
//     }
//   };

//   const handleEmergencyRequest = (e) => {
//     e.preventDefault();
//     const newReq = {
//       id: Date.now(),
//       blood: emergencyBloodGroup,
//       units: emergencyUnits,
//       urgency,
//       status: 'Donors Contacted'
//     };
//     setActiveEmergencies([newReq, ...activeEmergencies]);
//     setNotification(`Emergency request for ${emergencyUnits} units of ${emergencyBloodGroup} raised!`);
//     setTimeout(() => setNotification(''), 4000);
//     setShowEmergencyForm(false);
//     setEmergencyBloodGroup('');
//     setEmergencyUnits('');
//   };

//   const handleSaveProfile = () => {
//     setHospitalName(tempName);
//     setHospitalLocation(tempLocation);
//     setShowEditProfile(false);
//     setNotification('Hospital profile updated!');
//     setTimeout(() => setNotification(''), 3000);
//   };

//   const handleLogout = () => {
//     window.location.href = '/';
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: 'linear-gradient(to bottom, #fff9f9, #ffffff)',
//       fontFamily: '"Segoe UI", Roboto, sans-serif',
//       color: '#333',
//       padding: '40px 20px',
//       position: 'relative'
//     }}>
//       {/* Profile Corner */}
//       <div style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer', zIndex: 30 }}
//         onMouseEnter={() => setShowProfileMenu(true)}
//         onMouseLeave={() => setShowProfileMenu(false)}>
//         <img
//           src="https://static.vecteezy.com/system/resources/previews/024/553/734/non_2x/hospital-building-clipart-transparent-background-free-png.png"
//           alt="Hospital"
//           style={{ width: '80px', height: '80px', borderRadius: '16px', border: '4px solid #1976d2', boxShadow: '0 8px 20px rgba(25,118,210,0.3)' }}
//         />
//         {showProfileMenu && (
//           <div style={{ position: 'absolute', top: '90px', right: '0', background: 'white', borderRadius: '16px', boxShadow: '0 15px 40px rgba(0,0,0,0.25)', width: '240px', padding: '16px 0' }}>
//             <button onClick={() => setShowEditProfile(true)} style={menuBtn}>✏️ Edit Hospital Profile</button>
//             <button onClick={handleLogout} style={{...menuBtn, background: '#ff4d4d', color: 'white'}}>🚪 Logout</button>
//           </div>
//         )}
//       </div>

//       <h1 style={{ fontSize: 'clamp(40px, 6vw, 56px)', fontWeight: '900', color: '#1976d2', textAlign: 'center', marginBottom: '10px' }}>
//         {hospitalName}
//       </h1>
//       <p style={{ textAlign: 'center', fontSize: '20px', color: '#1976d2', marginBottom: '60px' }}>
//         ✅ Verified Hospital • {hospitalLocation}
//       </p>

//       {/* Random Fact & Thought */}
//       <div style={{ maxWidth: '900px', margin: '0 auto 60px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
//         <div style={{ background: '#f0f8ff', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(25,118,210,0.1)', borderLeft: '6px solid #1976d2' }}>
//           <h3 style={{ fontSize: '24px', color: '#1976d2', marginBottom: '15px' }}>🧠 Medical Fact</h3>
//           <p style={{ fontSize: '20px', lineHeight: '1.6' }}>{currentFact}</p>
//         </div>
//         <div style={{ background: '#fff0f0', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(211,47,47,0.1)', borderLeft: '6px solid #d32f2f' }}>
//           <h3 style={{ fontSize: '24px', color: '#d32f2f', marginBottom: '15px' }}>❤️ Thought for You</h3>
//           <p style={{ fontSize: '20px', lineHeight: '1.6', fontStyle: 'italic' }}>{currentThought}</p>
//         </div>
//       </div>

//       {/* Blood Stock Overview */}
//       <div style={{ maxWidth: '1200px', margin: '0 auto 60px' }}>
//         <h2 style={sectionTitle}>Current Blood Stock</h2>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px' }}>
//           {Object.entries(bloodStock).map(([group, units]) => (
//             <div key={group} style={{
//               background: 'white',
//               padding: '20px',
//               borderRadius: '16px',
//               textAlign: 'center',
//               boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
//               border: units < 10 ? '3px solid #ff4d4d' : '3px solid #4caf50'
//             }}>
//               <p style={{ fontSize: '28px', fontWeight: 'bold', color: units < 10 ? '#ff4d4d' : '#333' }}>{group}</p>
//               <p style={{ fontSize: '32px', fontWeight: '900' }}>{units} units</p>
//               <button onClick={() => { setEditingGroup(group); setNewUnits(units); setShowStockModal(true); }} style={{ marginTop: '10px', padding: '8px 16px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px' }}>
//                 Update
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Raise Emergency */}
//       <div style={{ textAlign: 'center', marginBottom: '60px' }}>
//         <button onClick={() => setShowEmergencyForm(true)} style={{
//           padding: '24px 60px',
//           fontSize: '28px',
//           background: '#d32f2f',
//           color: 'white',
//           border: 'none',
//           borderRadius: '24px',
//           cursor: 'pointer',
//           boxShadow: '0 20px 50px rgba(211,47,47,0.4)'
//         }}>
//           🚨 Raise Emergency Blood Request
//         </button>
//       </div>

//       {/* Active Emergencies */}
//       <div style={{ maxWidth: '1000px', margin: '0 auto 60px' }}>
//         <h2 style={sectionTitle}>Active Emergencies</h2>
//         {activeEmergencies.length === 0 ? <p style={{ textAlign: 'center', fontSize: '20px', color: '#777' }}>No active emergencies</p> : (
//           <div style={{ display: 'grid', gap: '20px' }}>
//             {activeEmergencies.map(req => (
//               <div key={req.id} style={{
//                 background: 'white',
//                 padding: '25px',
//                 borderRadius: '20px',
//                 boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
//                 borderLeft: req.urgency === 'Critical' ? '6px solid #ff4d4d' : '6px solid #ff9800'
//               }}>
//                 <p><strong>Blood Needed:</strong> {req.units} units of {req.blood}</p>
//                 <p><strong>Urgency:</strong> {req.urgency}</p>
//                 <p><strong>Status:</strong> {req.status}</p>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Analytics */}
//       <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
//         <h2 style={sectionTitle}>Analytics This Month</h2>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Requests Raised</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#d32f2f' }}>24</p>
//           </div>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Avg Response Time</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#1976d2' }}>18 min</p>
//           </div>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Most Needed</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#ff4d4d' }}>O-</p>
//           </div>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Lives Impacted</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#4caf50' }}>72</p>
//           </div>
//         </div>
//       </div>

//       {/* Modals - same as before */}
//       {/* ... (Update Stock, Emergency Request, Edit Profile modals - same code as previous) */}

//       {/* Notification */}
//       {notification && (
//         <div style={{
//           position: 'fixed',
//           bottom: '40px',
//           left: '50%',
//           transform: 'translateX(-50%)',
//           background: '#4caf50',
//           color: 'white',
//           padding: '20px 40px',
//           borderRadius: '20px',
//           fontSize: '20px',
//           boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
//           zIndex: 100
//         }}>
//           {notification}
//         </div>
//       )}
//     </div>
//   );
// };

// /* Styles - Fixed */
// const sectionTitle = { fontSize: 'clamp(36px, 5vw, 48px)', color: '#1976d2', textAlign: 'center', marginBottom: '40px' };
// const cardStyle = { background: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 15px 40px rgba(0,0,0,0.1)', textAlign: 'center' };
// const analyticsCard = { background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', textAlign: 'center' };
// const analyticsH3 = { fontSize: '22px', color: '#555', marginBottom: '15px' }; // ← Fixed: Separate variable
// const bigBtn = { padding: '18px 40px', fontSize: '22px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '16px', cursor: 'pointer' };
// const cancelBtn = { width: '100%', padding: '18px', marginTop: '16px', background: '#f0f0f0', border: 'none', borderRadius: '16px', fontSize: '20px', cursor: 'pointer' };
// const inputStyle = { width: '100%', padding: '20px', fontSize: '20px', borderRadius: '16px', border: '2px solid #ddd', marginBottom: '20px' };
// const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 };
// const modalContent = { background: 'white', padding: '50px 40px', borderRadius: '28px', maxWidth: '500px', width: '90%', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', textAlign: 'center' };
// const menuBtn = { width: '100%', padding: '16px 24px', background: 'none', border: 'none', textAlign: 'left', fontSize: '18px', cursor: 'pointer', color: '#333' };

// export default HospitalDashboard;

// import React, { useState, useEffect } from 'react';

// const HospitalDashboard = () => {
//   const [showProfileMenu, setShowProfileMenu] = useState(false);
//   const [showEditProfile, setShowEditProfile] = useState(false);
//   const [showStockModal, setShowStockModal] = useState(false);
//   const [showEmergencyForm, setShowEmergencyForm] = useState(false);
//   const [hospitalName, setHospitalName] = useState('City General Hospital');
//   const [hospitalLocation, setHospitalLocation] = useState('Mumbai, Maharashtra');
//   const [tempName, setTempName] = useState(hospitalName);
//   const [tempLocation, setTempLocation] = useState(hospitalLocation);
//   const [notification, setNotification] = useState('');
  
//   // Blood Stock State
//   const [bloodStock, setBloodStock] = useState({
//     'A+': 25, 'A-': 8, 'B+': 18, 'B-': 5,
//     'AB+': 12, 'AB-': 3, 'O+': 30, 'O-': 4
//   });
//   const [editingGroup, setEditingGroup] = useState('');
//   const [newUnits, setNewUnits] = useState('');

//   // Emergency Request
//   const [emergencyBloodGroup, setEmergencyBloodGroup] = useState('');
//   const [emergencyUnits, setEmergencyUnits] = useState('');
//   const [urgency, setUrgency] = useState('Medium');
// const [user, setUser] = useState(null);

// useEffect(() => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     axios.get('http://localhost:5000/api/user/profile', {
//       headers: { Authorization: `Bearer ${token}` }
//     }).then(res => setUser(res.data.user));
//   }
// }, []);

// // Then in JSX
// <h1>Welcome back, {user?.name || 'User'}!</h1>
//   // Active Emergencies
//   const [activeEmergencies, setActiveEmergencies] = useState([
//     { id: 1, blood: 'O-', units: 3, urgency: 'Critical', status: 'Donors Contacted' },
//     { id: 2, blood: 'A+', units: 2, urgency: 'Medium', status: 'Pending' }
//   ]);

//   // Random Fact & Thought
//   const facts = [
//     "The human body contains nearly 60% water.",
//     "Your brain uses 20% of your body's energy.",
//     "Red blood cells live for about 120 days.",
//     "The average adult heart pumps 2,000 gallons of blood per day.",
//     "Human blood is never blue — it's always red!"
//   ];
//   const thoughts = [
//     "Every unit of blood can save up to three lives.",
//     "Hospitals like yours are the bridge between donors and patients.",
//     "Your work turns hope into reality.",
//     "In emergencies, you are the calm in the storm.",
//     "Saving lives is the greatest profession."
//   ];
//   const [currentFact, setCurrentFact] = useState('');
//   const [currentThought, setCurrentThought] = useState('');

//   useEffect(() => {
//     setCurrentFact(facts[Math.floor(Math.random() * facts.length)]);
//     setCurrentThought(thoughts[Math.floor(Math.random() * thoughts.length)]);
//   }, []);

//   const handleUpdateStock = () => {
//     if (newUnits && editingGroup) {
//       setBloodStock({ ...bloodStock, [editingGroup]: parseInt(newUnits) });
//       setNotification(`Updated ${editingGroup} stock to ${newUnits} units`);
//       setTimeout(() => setNotification(''), 3000);
//       setShowStockModal(false);
//       setNewUnits('');
//     }
//   };

//   const handleEmergencyRequest = (e) => {
//     e.preventDefault();
//     const newReq = {
//       id: Date.now(),
//       blood: emergencyBloodGroup,
//       units: emergencyUnits,
//       urgency,
//       status: 'Donors Contacted'
//     };
//     setActiveEmergencies([newReq, ...activeEmergencies]);
//     setNotification(`Emergency request for ${emergencyUnits} units of ${emergencyBloodGroup} raised!`);
//     setTimeout(() => setNotification(''), 4000);
//     setShowEmergencyForm(false);
//     setEmergencyBloodGroup('');
//     setEmergencyUnits('');
//   };

//   const handleSaveProfile = () => {
//     setHospitalName(tempName || 'Hospital');
//     setHospitalLocation(tempLocation || 'Unknown');
//     setShowEditProfile(false);
//     setNotification('Hospital profile updated successfully!');
//     setTimeout(() => setNotification(''), 3000);
//   };

//   const handleLogout = () => {
//     window.location.href = '/';
//   };

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: 'linear-gradient(to bottom, #fff9f9, #ffffff)',
//       fontFamily: '"Segoe UI", Roboto, sans-serif',
//       color: '#333',
//       padding: '40px 20px',
//       position: 'relative'
//     }}>
//       {/* Profile Corner */}
//       <div style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer', zIndex: 30 }}
//         onMouseEnter={() => setShowProfileMenu(true)}
//         onMouseLeave={() => setShowProfileMenu(false)}>
//         <img
//           src="https://static.vecteezy.com/system/resources/previews/024/553/734/non_2x/hospital-building-clipart-transparent-background-free-png.png"
//           alt="Hospital"
//           style={{ width: '80px', height: '80px', borderRadius: '16px', border: '4px solid #1976d2', boxShadow: '0 8px 20px rgba(25,118,210,0.3)' }}
//         />
//         {showProfileMenu && (
//           <div style={{ position: 'absolute', top: '90px', right: '0', background: 'white', borderRadius: '16px', boxShadow: '0 15px 40px rgba(0,0,0,0.25)', width: '240px', padding: '16px 0' }}>
//             <button onClick={() => setShowEditProfile(true)} style={menuBtn}>✏️ Edit Hospital Profile</button>
//             <button onClick={handleLogout} style={{...menuBtn, background: '#ff4d4d', color: 'white'}}>🚪 Logout</button>
//           </div>
//         )}
//       </div>

//       <h1 style={{ fontSize: 'clamp(40px, 6vw, 56px)', fontWeight: '900', color: '#1976d2', textAlign: 'center', marginBottom: '10px' }}>
//         {hospitalName}
//       </h1>
//       <p style={{ textAlign: 'center', fontSize: '20px', color: '#1976d2', marginBottom: '60px' }}>
//         ✅ Verified Hospital • {hospitalLocation}
//       </p>

//       {/* Random Fact & Thought */}
//       <div style={{ maxWidth: '900px', margin: '0 auto 60px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
//         <div style={{ background: '#f0f8ff', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(25,118,210,0.1)', borderLeft: '6px solid #1976d2' }}>
//           <h3 style={{ fontSize: '24px', color: '#1976d2', marginBottom: '15px' }}>🧠 Medical Fact</h3>
//           <p style={{ fontSize: '20px', lineHeight: '1.6' }}>{currentFact}</p>
//         </div>
//         <div style={{ background: '#fff0f0', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(211,47,47,0.1)', borderLeft: '6px solid #d32f2f' }}>
//           <h3 style={{ fontSize: '24px', color: '#d32f2f', marginBottom: '15px' }}>❤️ Thought for You</h3>
//           <p style={{ fontSize: '20px', lineHeight: '1.6', fontStyle: 'italic' }}>{currentThought}</p>
//         </div>
//       </div>

//       {/* Blood Stock Overview */}
//       <div style={{ maxWidth: '1200px', margin: '0 auto 60px' }}>
//         <h2 style={sectionTitle}>Current Blood Stock</h2>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '20px' }}>
//           {Object.entries(bloodStock).map(([group, units]) => (
//             <div key={group} style={{
//               background: 'white',
//               padding: '20px',
//               borderRadius: '16px',
//               textAlign: 'center',
//               boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
//               border: units < 10 ? '3px solid #ff4d4d' : '3px solid #4caf50'
//             }}>
//               <p style={{ fontSize: '28px', fontWeight: 'bold', color: units < 10 ? '#ff4d4d' : '#333' }}>{group}</p>
//               <p style={{ fontSize: '32px', fontWeight: '900' }}>{units} units</p>
//               {units < 10 && <p style={{ color: '#ff4d4d', fontSize: '16px', marginTop: '8px' }}>⚠️ Low Stock!</p>}
//               <button onClick={() => { setEditingGroup(group); setNewUnits(units); setShowStockModal(true); }} style={{ marginTop: '10px', padding: '8px 16px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px' }}>
//                 Update
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Raise Emergency */}
//       <div style={{ textAlign: 'center', marginBottom: '60px' }}>
//         <button onClick={() => setShowEmergencyForm(true)} style={{
//           padding: '24px 60px',
//           fontSize: '28px',
//           background: '#d32f2f',
//           color: 'white',
//           border: 'none',
//           borderRadius: '24px',
//           cursor: 'pointer',
//           boxShadow: '0 20px 50px rgba(211,47,47,0.4)'
//         }}>
//           🚨 Raise Emergency Blood Request
//         </button>
//       </div>

//       {/* Active Emergencies */}
//       <div style={{ maxWidth: '1000px', margin: '0 auto 60px' }}>
//         <h2 style={sectionTitle}>Active Emergencies</h2>
//         {activeEmergencies.length === 0 ? <p style={{ textAlign: 'center', fontSize: '20px', color: '#777' }}>No active emergencies</p> : (
//           <div style={{ display: 'grid', gap: '20px' }}>
//             {activeEmergencies.map(req => (
//               <div key={req.id} style={{
//                 background: 'white',
//                 padding: '25px',
//                 borderRadius: '20px',
//                 boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
//                 borderLeft: req.urgency === 'Critical' ? '6px solid #ff4d4d' : '6px solid #ff9800'
//               }}>
//                 <p><strong>Blood Needed:</strong> {req.units} units of {req.blood}</p>
//                 <p><strong>Urgency:</strong> {req.urgency}</p>
//                 <p><strong>Status:</strong> {req.status}</p>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Analytics */}
//       <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
//         <h2 style={sectionTitle}>Analytics This Month</h2>
//         <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Requests Raised</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#d32f2f' }}>24</p>
//           </div>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Avg Response Time</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#1976d2' }}>18 min</p>
//           </div>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Most Needed</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#ff4d4d' }}>O-</p>
//           </div>
//           <div style={analyticsCard}>
//             <h3 style={analyticsH3}>Lives Impacted</h3>
//             <p style={{ fontSize: '36px', fontWeight: 'bold', color: '#4caf50' }}>72</p>
//           </div>
//         </div>
//       </div>

//       {/* Update Stock Modal */}
//       {showStockModal && (
//         <div style={modalOverlay}>
//           <div style={modalContent}>
//             <h2 style={{ fontSize: '32px', color: '#1976d2', marginBottom: '30px' }}>Update {editingGroup} Stock</h2>
//             <input type="number" value={newUnits} onChange={(e) => setNewUnits(e.target.value)} placeholder="Enter units" style={inputStyle} />
//             <button onClick={handleUpdateStock} style={bigBtn}>Save</button>
//             <button onClick={() => setShowStockModal(false)} style={cancelBtn}>Cancel</button>
//           </div>
//         </div>
//       )}

//       {/* Emergency Request Modal */}
//       {showEmergencyForm && (
//         <div style={modalOverlay}>
//           <div style={modalContent}>
//             <h2 style={{ fontSize: '36px', color: '#d32f2f', marginBottom: '30px' }}>Raise Emergency Request</h2>
//             <form onSubmit={handleEmergencyRequest}>
//               <select value={emergencyBloodGroup} onChange={(e) => setEmergencyBloodGroup(e.target.value)} required style={inputStyle}>
//                 <option value="" disabled>Select Blood Group</option>
//                 {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg}>{bg}</option>)}
//               </select>
//               <input type="number" placeholder="Units Needed" value={emergencyUnits} onChange={(e) => setEmergencyUnits(e.target.value)} required min="1" style={inputStyle} />
//               <select value={urgency} onChange={(e) => setUrgency(e.target.value)} style={inputStyle}>
//                 <option>Low</option>
//                 <option>Medium</option>
//                 <option>Critical</option>
//               </select>
//               <button type="submit" style={bigBtn}>Raise Request</button>
//               <button type="button" onClick={() => setShowEmergencyForm(false)} style={cancelBtn}>Cancel</button>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Edit Profile Modal */}
//       {showEditProfile && (
//         <div style={modalOverlay}>
//           <div style={modalContent}>
//             <h2 style={{ fontSize: '36px', color: '#1976d2', marginBottom: '30px' }}>Edit Hospital Profile</h2>
//             <input value={tempName} onChange={(e) => setTempName(e.target.value)} placeholder="Hospital Name" style={inputStyle} />
//             <input value={tempLocation} onChange={(e) => setTempLocation(e.target.value)} placeholder="Location" style={inputStyle} />
//             <button onClick={handleSaveProfile} style={bigBtn}>Save Changes</button>
//             <button onClick={() => setShowEditProfile(false)} style={cancelBtn}>Cancel</button>
//           </div>
//         </div>
//       )}

//       {/* Notification */}
//       {notification && (
//         <div style={{
//           position: 'fixed',
//           bottom: '40px',
//           left: '50%',
//           transform: 'translateX(-50%)',
//           background: '#4caf50',
//           color: 'white',
//           padding: '20px 40px',
//           borderRadius: '20px',
//           fontSize: '20px',
//           boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
//           zIndex: 100
//         }}>
//           {notification}
//         </div>
//       )}
//     </div>
//   );
// };

// /* Styles */
// const sectionTitle = { fontSize: 'clamp(36px, 5vw, 48px)', color: '#1976d2', textAlign: 'center', marginBottom: '40px' };
// const cardStyle = { background: 'white', padding: '40px', borderRadius: '24px', boxShadow: '0 15px 40px rgba(0,0,0,0.1)', textAlign: 'center' };
// const analyticsCard = { background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', textAlign: 'center' };
// const analyticsH3 = { fontSize: '22px', color: '#555', marginBottom: '15px' };
// const bigBtn = { padding: '18px 40px', fontSize: '22px', background: '#d32f2f', color: 'white', border: 'none', borderRadius: '16px', cursor: 'pointer' };
// const cancelBtn = { width: '100%', padding: '18px', marginTop: '16px', background: '#f0f0f0', border: 'none', borderRadius: '16px', fontSize: '20px', cursor: 'pointer' };
// const inputStyle = { width: '100%', padding: '20px', fontSize: '20px', borderRadius: '16px', border: '2px solid #ddd', marginBottom: '20px' };
// const modalOverlay = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 };
// const modalContent = { background: 'white', padding: '50px 40px', borderRadius: '28px', maxWidth: '500px', width: '90%', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', textAlign: 'center' };
// const menuBtn = { width: '100%', padding: '16px 24px', background: 'none', border: 'none', textAlign: 'left', fontSize: '18px', cursor: 'pointer', color: '#333' };

// export default HospitalDashboard;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const HospitalDashboard = () => {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showStockModal, setShowStockModal] = useState(false);
  const [showEmergencyForm, setShowEmergencyForm] = useState(false);
  const [hospitalName, setHospitalName] = useState('City General Hospital');
  const [hospitalLocation, setHospitalLocation] = useState('Mumbai, Maharashtra');
  const [tempName, setTempName] = useState(hospitalName);
  const [tempLocation, setTempLocation] = useState(hospitalLocation);
  const [notification, setNotification] = useState('');
  
  // Blood Stock
  const [bloodStock, setBloodStock] = useState({
    'A+': 25, 'A-': 8, 'B+': 18, 'B-': 5,
    'AB+': 12, 'AB-': 3, 'O+': 30, 'O-': 4
  });
  const [editingGroup, setEditingGroup] = useState('');
  const [newUnits, setNewUnits] = useState('');

  // Emergency Request
  const [emergencyBloodGroup, setEmergencyBloodGroup] = useState('');
  const [emergencyUnits, setEmergencyUnits] = useState('');
  const [urgency, setUrgency] = useState('Medium');

  // Active Emergencies
  const [activeEmergencies, setActiveEmergencies] = useState([
    { id: 1, blood: 'O-', units: 3, urgency: 'Critical', status: 'Donors Contacted' },
    { id: 2, blood: 'A+', units: 2, urgency: 'Medium', status: 'Pending' }
  ]);

  // Random Fact & Thought
  const facts = [
    "One blood donation can save up to three lives.",
    "Red blood cells live for about 120 days.",
    "The average adult has about 1.2-1.5 gallons of blood.",
    "O- is the universal donor blood type.",
    "Blood makes up about 8% of your body weight."
  ];
  const thoughts = [
    "You are the bridge between hope and survival.",
    "Every drop counts in saving a life.",
    "Your work turns strangers into heroes.",
    "In emergencies, you are the calm that saves lives.",
    "Thank you for being the lifeline."
  ];
  const [currentFact] = useState(facts[Math.floor(Math.random() * facts.length)]);
  const [currentThought] = useState(thoughts[Math.floor(Math.random() * thoughts.length)]);

  const showNotif = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  const handleUpdateStock = () => {
    if (!newUnits || !editingGroup) return;
    setBloodStock(prev => ({ ...prev, [editingGroup]: parseInt(newUnits) }));
    showNotif(`Updated ${editingGroup} stock to ${newUnits} units`);
    setShowStockModal(false);
    setNewUnits('');
    setEditingGroup('');
  };

  const handleEmergencyRequest = (e) => {
    e.preventDefault();
    if (!emergencyBloodGroup || !emergencyUnits) return;

    const newReq = {
      id: Date.now(),
      blood: emergencyBloodGroup,
      units: parseInt(emergencyUnits),
      urgency,
      status: 'Donors Contacted'
    };
    setActiveEmergencies([newReq, ...activeEmergencies]);
    showNotif(`Emergency request for ${emergencyUnits} units of ${emergencyBloodGroup} raised!`);
    setShowEmergencyForm(false);
    setEmergencyBloodGroup('');
    setEmergencyUnits('');
    setUrgency('Medium');
  };

  const handleSaveProfile = () => {
    setHospitalName(tempName);
    setHospitalLocation(tempLocation);
    setShowEditProfile(false);
    showNotif('Hospital profile updated successfully!');
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #fff9f9, #ffffff)',
      fontFamily: '"Segoe UI", Roboto, sans-serif',
      color: '#333',
      padding: '40px 20px'
    }}>
      {/* Profile Dropdown */}
      <div style={{ position: 'absolute', top: '30px', right: '30px', zIndex: 50 }}
        onMouseEnter={() => setShowProfileMenu(true)}
        onMouseLeave={() => setShowProfileMenu(false)}>
        <div style={{
          width: '80px',
          height: '80px',
          background: '#1976d2',
          borderRadius: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '36px',
          fontWeight: 'bold',
          boxShadow: '0 10px 30px rgba(25,118,210,0.4)',
          cursor: 'pointer'
        }}>
          H
        </div>
        {showProfileMenu && (
          <div style={{
            position: 'absolute',
            top: '95px',
            right: 0,
            background: 'white',
            borderRadius: '20px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            width: '260px',
            padding: '20px 0'
          }}>
            <button onClick={() => setShowEditProfile(true)} style={menuItem}>✏️ Edit Hospital Profile</button>
            <button onClick={handleLogout} style={{...menuItem, color: '#ff4d4d'}}>🚪 Logout</button>
          </div>
        )}
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{
          fontSize: 'clamp(48px, 7vw, 72px)',
          fontWeight: '900',
          color: '#1976d2',
          marginBottom: '10px'
        }}>
          {hospitalName}
        </h1>
        <p style={{ fontSize: '26px', color: '#1976d2', fontWeight: '600' }}>
          ✅ Verified Hospital • {hospitalLocation}
        </p>
      </div>

      {/* Fact & Thought Cards */}
      <div style={{ maxWidth: '1000px', margin: '0 auto 80px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '40px' }}>
        <div style={infoCard('#e3f2fd', '#1976d2')}>
          <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>🧠 Medical Fact</h3>
          <p style={{ fontSize: '22px', lineHeight: '1.7' }}>{currentFact}</p>
        </div>
        <div style={infoCard('#ffebee', '#d32f2f')}>
          <h3 style={{ fontSize: '28px', marginBottom: '20px' }}>❤️ Thought for You</h3>
          <p style={{ fontSize: '22px', lineHeight: '1.7', fontStyle: 'italic' }}>{currentThought}</p>
        </div>
      </div>

      {/* Blood Stock */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 80px' }}>
        <h2 style={sectionTitle}>Current Blood Stock</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '30px' }}>
          {Object.entries(bloodStock).map(([group, units]) => (
            <div key={group} style={{
              ...stockCard,
              borderLeft: units < 10 ? '8px solid #ff4d4d' : '8px solid #4caf50'
            }}>
              <p style={{ fontSize: '32px', fontWeight: 'bold', color: units < 10 ? '#ff4d4d' : '#333' }}>{group}</p>
              <p style={{ fontSize: '40px', fontWeight: '900', margin: '10px 0' }}>{units}</p>
              <p style={{ fontSize: '18px', color: '#666' }}>units</p>
              {units < 10 && <p style={{ color: '#ff4d4d', fontSize: '16px', marginTop: '10px', fontWeight: 'bold' }}>⚠️ Low Stock!</p>}
              <button
                onClick={() => {
                  setEditingGroup(group);
                  setNewUnits(units);
                  setShowStockModal(true);
                }}
                style={smallBtn}
              >
                Update Stock
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Raise Emergency Button */}
      <div style={{ textAlign: 'center', margin: '80px 0' }}>
        <button
          onClick={() => setShowEmergencyForm(true)}
          style={emergencyBtn}
        >
          🚨 Raise Emergency Blood Request
        </button>
      </div>

      {/* Active Emergencies */}
      <div style={{ maxWidth: '1000px', margin: '0 auto 80px' }}>
        <h2 style={sectionTitle}>Active Emergency Requests</h2>
        {activeEmergencies.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '26px', color: '#888' }}>
            No active emergencies right now
          </p>
        ) : (
          <div style={{ display: 'grid', gap: '30px' }}>
            {activeEmergencies.map(req => (
              <div key={req.id} style={{
                ...emergencyCard,
                borderLeft: req.urgency === 'Critical' ? '10px solid #ff1744' : '10px solid #ff9800'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '28px', fontWeight: 'bold' }}>
                      {req.units} units of {req.blood} needed
                    </p>
                    <p style={{ fontSize: '22px', color: '#555' }}>
                      Urgency: <strong style={{ color: req.urgency === 'Critical' ? '#ff1744' : '#ff9800' }}>{req.urgency}</strong>
                    </p>
                  </div>
                  <span style={{
                    background: '#e8f5e8',
                    color: '#2e7d32',
                    padding: '12px 24px',
                    borderRadius: '50px',
                    fontSize: '18px',
                    fontWeight: 'bold'
                  }}>
                    {req.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Analytics */}
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={sectionTitle}>This Month Analytics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
          <div style={analyticsCard}>
            <h3 style={{ fontSize: '24px', color: '#555', marginBottom: '20px' }}>Requests Raised</h3>
            <p style={{ fontSize: '48px', fontWeight: '900', color: '#d32f2f' }}>24</p>
          </div>
          <div style={analyticsCard}>
            <h3 style={{ fontSize: '24px', color: '#555', marginBottom: '20px' }}>Avg Response Time</h3>
            <p style={{ fontSize: '48px', fontWeight: '900', color: '#1976d2' }}>18 min</p>
          </div>
          <div style={analyticsCard}>
            <h3 style={{ fontSize: '24px', color: '#555', marginBottom: '20px' }}>Most Needed Blood</h3>
            <p style={{ fontSize: '48px', fontWeight: '900', color: '#ff4d4d' }}>O-</p>
          </div>
          <div style={analyticsCard}>
            <h3 style={{ fontSize: '24px', color: '#555', marginBottom: '20px' }}>Lives Impacted</h3>
            <p style={{ fontSize: '48px', fontWeight: '900', color: '#4caf50' }}>72</p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showStockModal && (
        <div style={modalOverlay} onClick={() => setShowStockModal(false)}>
          <div style={modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: '36px', color: '#1976d2', marginBottom: '30px' }}>
              Update {editingGroup} Stock
            </h2>
            <input
              type="number"
              value={newUnits}
              onChange={(e) => setNewUnits(e.target.value)}
              placeholder="Enter units"
              style={modalInput}
            />
            <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
              <button onClick={handleUpdateStock} style={modalBtn}>Save</button>
              <button onClick={() => setShowStockModal(false)} style={modalCancel}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showEmergencyForm && (
        <div style={modalOverlay} onClick={() => setShowEmergencyForm(false)}>
          <div style={modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: '40px', color: '#d32f2f', marginBottom: '40px' }}>
              Raise Emergency Request
            </h2>
            <form onSubmit={handleEmergencyRequest}>
              <select value={emergencyBloodGroup} onChange={(e) => setEmergencyBloodGroup(e.target.value)} required style={modalInput}>
                <option value="" disabled>Select Blood Group</option>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => (
                  <option key={bg} value={bg}>{bg}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Units Needed"
                value={emergencyUnits}
                onChange={(e) => setEmergencyUnits(e.target.value)}
                required
                min="1"
                style={modalInput}
              />
              <select value={urgency} onChange={(e) => setUrgency(e.target.value)} style={modalInput}>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="Critical">Critical</option>
              </select>
              <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
                <button type="submit" style={modalBtn}>Raise Request</button>
                <button type="button" onClick={() => setShowEmergencyForm(false)} style={modalCancel}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditProfile && (
        <div style={modalOverlay} onClick={() => setShowEditProfile(false)}>
          <div style={modal} onClick={(e) => e.stopPropagation()}>
            <h2 style={{ fontSize: '36px', color: '#1976d2', marginBottom: '40px' }}>
              Edit Hospital Profile
            </h2>
            <input value={tempName} onChange={(e) => setTempName(e.target.value)} placeholder="Hospital Name" style={modalInput} />
            <input value={tempLocation} onChange={(e) => setTempLocation(e.target.value)} placeholder="Location" style={modalInput} />
            <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
              <button onClick={handleSaveProfile} style={modalBtn}>Save Changes</button>
              <button onClick={() => setShowEditProfile(false)} style={modalCancel}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div style={{
          position: 'fixed',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: '#4caf50',
          color: 'white',
          padding: '20px 50px',
          borderRadius: '50px',
          fontSize: '22px',
          fontWeight: 'bold',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          zIndex: 1000,
          animation: 'slideUp 0.5s ease-out'
        }}>
          {notification}
        </div>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from { transform: translate(-50%, 100px); opacity: 0; }
          to { transform: translate(-50%, 0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

/* Styles */
const sectionTitle = {
  fontSize: 'clamp(40px, 5vw, 56px)',
  color: '#1976d2',
  textAlign: 'center',
  marginBottom: '50px',
  fontWeight: '800'
};

const stockCard = {
  background: 'white',
  padding: '30px',
  borderRadius: '24px',
  textAlign: 'center',
  boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
};

const smallBtn = {
  marginTop: '15px',
  padding: '10px 20px',
  background: '#1976d2',
  color: 'white',
  border: 'none',
  borderRadius: '12px',
  fontSize: '16px',
  cursor: 'pointer'
};

const emergencyBtn = {
  padding: '30px 70px',
  fontSize: '36px',
  background: '#d32f2f',
  color: 'white',
  border: 'none',
  borderRadius: '36px',
  cursor: 'pointer',
  boxShadow: '0 30px 80px rgba(211,47,47,0.5)',
  transition: 'all 0.4s'
};

const emergencyCard = {
  background: 'white',
  padding: '35px',
  borderRadius: '24px',
  boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
};

const analyticsCard = {
  background: 'white',
  padding: '40px',
  borderRadius: '24px',
  textAlign: 'center',
  boxShadow: '0 15px 40px rgba(0,0,0,0.1)'
};

const infoCard = (bg, color) => ({
  background: bg,
  padding: '40px',
  borderRadius: '24px',
  boxShadow: '0 15px 40px rgba(0,0,0,0.1)',
  borderLeft: `8px solid ${color}`
});

const menuItem = {
  width: '100%',
  padding: '18px 30px',
  background: 'none',
  border: 'none',
  textAlign: 'left',
  fontSize: '20px',
  cursor: 'pointer',
  color: '#333',
  transition: 'background 0.3s'
};

const modalOverlay = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0,0,0,0.7)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 100
};

const modal = {
  background: 'white',
  padding: '60px 50px',
  borderRadius: '36px',
  maxWidth: '600px',
  width: '90%',
  boxShadow: '0 40px 100px rgba(0,0,0,0.4)',
  textAlign: 'center'
};

const modalInput = {
  width: '100%',
  padding: '25px',
  fontSize: '24px',
  borderRadius: '20px',
  border: '3px solid #ddd',
  marginBottom: '30px',
  textAlign: 'center'
};

const modalBtn = {
  flex: 1,
  padding: '25px',
  fontSize: '26px',
  background: '#d32f2f',
  color: 'white',
  border: 'none',
  borderRadius: '20px',
  cursor: 'pointer'
};

const modalCancel = {
  flex: 1,
  padding: '25px',
  fontSize: '26px',
  background: '#f0f0f0',
  color: '#333',
  border: 'none',
  borderRadius: '20px',
  cursor: 'pointer'
};

export default HospitalDashboard;