
import React from "react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #fff9f9, #ffffff)",
        fontFamily: '"Segoe UI", Roboto, sans-serif',
        color: "#333",
        overflowX: "hidden",
      }}
    >
      
      {/* ================= HERO ================= */}
      <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              fontSize: `${36 + i * 8}px`,
              color: "#d32f2f",
              opacity: 0.06 + i * 0.02,
              left: `${5 + i * 6}%`,
              top: `${10 + (i % 6) * 12}%`,
              animation: `float ${6 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
              pointerEvents: "none",
            }}
          >
            🩸
          </div>
        ))}
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px 20px",
            textAlign: "center",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "520px",
              background:
                "radial-gradient(circle at top center, #ffebee 0%, transparent 70%)",
              opacity: 0.6,
              zIndex: -1,
            }}
          />
          <h1
            style={{
              fontSize: "clamp(80px, 11vw, 140px)",
              fontWeight: "900",
              color: "#d32f2f",
              marginBottom: "32px",
              letterSpacing: "-4px",
              textShadow: "4px 6px 16px rgba(211,47,47,0.3)",
            }}
          >
            CODE RED
          </h1>
          <p
            style={{
              fontSize: "clamp(26px, 3.5vw, 40px)",
              fontWeight: "600",
              marginBottom: "80px",
              maxWidth: "1000px",
            }}
          >
            Emergency Blood Donor Connection Platform
          </p>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "44px",
              alignItems: "center",
              width: "100%",
              maxWidth: "560px",
            }}
          >
            {/* Real Auth Routes */}
            <Link to="/auth/patient" style={buttonStyle("#d32f2f", "white")}>
              I Need Blood
            </Link>
            <Link
              to="/auth/donor"
              style={buttonStyle("white", "#d32f2f", "10px solid #d32f2f")}
            >
              I Want to Donate
            </Link>
            <Link to="/auth/hospital" style={buttonStyle("#1976d2", "white")}>
              Hospital Login
            </Link>
          </div>

          <p
            style={{
              marginTop: "100px",
              fontSize: "24px",
              maxWidth: "1000px",
              lineHeight: "1.8",
            }}
          >
            Instantly connect patients and hospitals with verified nearby blood
            donors during critical emergencies.
            <br />
            <strong>Every second counts. Be the lifeline today.</strong>
          </p>

          {/* Toll Free Helpline Card */}
          <div style={{
            marginTop: "80px",
            padding: "30px 40px",
            background: "white",
            borderRadius: "24px",
            boxShadow: "0 12px 36px rgba(0,0,0,0.15)",
            maxWidth: "600px",
            borderLeft: "8px solid #d32f2f"
          }}>
            <h3 style={{ fontSize: "28px", color: "#d32f2f", marginBottom: "20px" }}>
              📞 Emergency Helpline (Toll Free)
            </h3>
            <p style={{ fontSize: "22px", margin: "10px 0" }}>
              National Blood Helpline: <strong>1800-180-1111</strong><br/>
              Blood Bank Helpline: <strong>104</strong> (Select States)<br/>
              NBTC India: <strong>011-23340288</strong>
            </p>
            <p style={{ fontSize: "18px", color: "#555", marginTop: "15px" }}>
              Call for urgent blood requirement or donor assistance.
            </p>
          </div>
        </div>
      </div>

      {/* ================= SECTIONS ================= */}
      <section style={sectionStyle}>
        <h2 style={sectionTitle}>How Your Donation Saves Lives</h2>
        <img
          src="https://media.tenor.com/x8fVFEAS17gAAAAM/giving-blood-blood-donation.gif"
          alt="Blood donation animation"
          style={imageStyle}
        />
        <img
          src="https://cdnl.iconscout.com/lottie/premium/thumb/blood-donor-animation-gif-download-7169531.gif"
          alt="Blood donor animation"
          style={{ ...imageStyle, marginTop: "40px" }}
        />
        <p style={sectionText}>
          One blood donation can save up to <strong>three lives</strong>.
        </p>
      </section>

      <section style={{ ...sectionStyle, background: "#f8f9fa" }}>
        <h2 style={sectionTitle}>Platform Features</h2>
        <p style={sectionSubText}>
          Built for reliability and speed in life-critical situations
        </p>
        <div style={gridStyle}>
          {features.map((f, i) => (
            <div key={i} style={featureCard}>
              <div style={{ fontSize: "56px" }}>{f.icon}</div>
              <h3 style={{ fontSize: "26px", color: "#d32f2f" }}>{f.title}</h3>
              <p style={{ fontSize: "20px" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={sectionStyle}>
        <h2 style={sectionTitle}>Blood Type Compatibility</h2>
        <div style={gridStyle}>
          {bloodTypes.map((bt, i) => (
            <div
              key={i}
              style={bloodCard}
              onMouseEnter={(e) =>
                (e.currentTarget.querySelector(".hover-info").style.opacity = 1)
              }
              onMouseLeave={(e) =>
                (e.currentTarget.querySelector(".hover-info").style.opacity = 0)
              }
            >
              <div style={bloodCircle(bt.color)}>{bt.type}</div>
              <p style={{ fontSize: "20px", fontWeight: "600" }}>
                {bt.percent} of population
              </p>
              {bt.special && <span style={tagStyle}>{bt.special}</span>}
              <div className="hover-info" style={hoverInfo}>
                <strong>Donate to:</strong> {bt.donate}
                <br />
                <strong>Receive from:</strong> {bt.receive}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ ...sectionStyle, background: "#fff9f9" }}>
        <h2 style={sectionTitle}>Be a Hero Today</h2>
        <img
          src="https://cdnl.iconscout.com/lottie/premium/thumb/people-donating-blood-animation-gif-download-10244798.gif"
          alt="People donating blood animation"
          style={imageStyle}
        />
        <img
          src="https://www.hhs.gov/givingequalsliving/sites/default/files/campaign-materials/03%20-%20HHS-OIDP-Blood%20Donors%20Save%20Lives.gif"
          alt="Blood donors save lives animation"
          style={{ ...imageStyle, marginTop: "40px" }}
        />
      </section>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-22px); }
        }
      `}</style>
    </div>
  );
};

/* ================= STYLES ================= */
const buttonStyle = (bg, color, border = "none") => ({
  width: "100%",
  padding: "26px",
  fontSize: "26px",
  fontWeight: "800",
  backgroundColor: bg,
  color,
  border,
  borderRadius: "22px",
  textDecoration: "none",
  textAlign: "center",
  boxShadow: "0 14px 36px rgba(0,0,0,0.2)",
});
const sectionStyle = {
  padding: "140px 20px",
  textAlign: "center",
  maxWidth: "1400px",
  margin: "0 auto",
};
const sectionTitle = {
  fontSize: "clamp(40px, 5vw, 56px)",
  color: "#d32f2f",
  marginBottom: "40px",
};
const sectionText = {
  fontSize: "24px",
  maxWidth: "900px",
  margin: "30px auto 0",
};
const sectionSubText = {
  fontSize: "26px",
  marginBottom: "70px",
};
const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "36px",
};
const featureCard = {
  background: "white",
  padding: "40px",
  borderRadius: "22px",
  boxShadow: "0 12px 36px rgba(0,0,0,0.12)",
  minHeight: "260px",
};
const bloodCard = {
  background: "white",
  padding: "36px",
  borderRadius: "22px",
  boxShadow: "0 12px 36px rgba(0,0,0,0.12)",
  minHeight: "380px",
  transition: "transform 0.3s",
  cursor: "pointer",
};
const bloodCircle = (color) => ({
  width: "120px",
  height: "120px",
  background: color,
  color: "white",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "34px",
  fontWeight: "bold",
  margin: "0 auto 20px",
});
const tagStyle = {
  display: "inline-block",
  background: "#d32f2f",
  color: "white",
  padding: "8px 18px",
  borderRadius: "20px",
  fontSize: "16px",
  marginTop: "12px",
};
const hoverInfo = {
  marginTop: "18px",
  padding: "18px",
  background: "#ffebee",
  borderRadius: "14px",
  fontSize: "18px",
  opacity: 0,
  transition: "opacity 0.3s",
};
const imageStyle = {
  maxWidth: "900px",
  width: "100%",
  borderRadius: "22px",
  boxShadow: "0 22px 44px rgba(0,0,0,0.25)",
};
const features = [
  { icon: "📍", title: "Location-Based Matching", desc: "Find nearby donors instantly using GPS" },
  { icon: "⏱️", title: "Real-Time Tracking", desc: "Track request status in real time" },
  { icon: "🔔", title: "Instant Notifications", desc: "Alerts to eligible donors in seconds" },
  { icon: "✅", title: "Verified Network", desc: "All donors and hospitals are verified" },
  { icon: "📊", title: "Analytics Dashboard", desc: "City-wise response metrics" },
  { icon: "👥", title: "Role-Based Access", desc: "Separate dashboards for each role" },
  { icon: "📱", title: "Mobile Friendly", desc: "Works smoothly on all devices" },
  { icon: "📜", title: "Donation History", desc: "Track past donations easily" },
];
const bloodTypes = [
  { type: "A+", color: "#ff9999", percent: "30%", donate: "A+, AB+", receive: "A+, A-, O+, O-" },
  { type: "A-", color: "#ff6666", percent: "6%", donate: "A-, A+, AB-, AB+", receive: "A-, O-" },
  { type: "B+", color: "#ff9999", percent: "30%", donate: "B+, AB+", receive: "B+, B-, O+, O-" },
  { type: "B-", color: "#ff6666", percent: "2%", donate: "B-, B+, AB-, AB+", receive: "B-, O-" },
  { type: "AB+", color: "#ff4d4d", percent: "4%", special: "Universal Recipient", donate: "AB+", receive: "All" },
  { type: "AB-", color: "#ff3333", percent: "1%", donate: "AB-, AB+", receive: "AB-, A-, B-, O-" },
  { type: "O+", color: "#ff9999", percent: "35%", donate: "All +", receive: "O+, O-" },
  { type: "O-", color: "#ff3333", percent: "6%", special: "Universal Donor", donate: "All", receive: "O-" },
];

export default Landing;

// import React from "react";
// import { Link } from "react-router-dom";

// const Landing = () => {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         background: "linear-gradient(to bottom, #fff9f9, #ffffff)",
//         fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif',
//         color: "#333",
//         overflowX: "hidden",
//       }}
//     >
//       {/* ================= HERO ================= */}
//       <div style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
//         {/* Floating Blood Drops Background */}
//         {[...Array(18)].map((_, i) => (
//           <div
//             key={i}
//             style={{
//               position: "absolute",
//               fontSize: `${40 + i * 10}px`,
//               color: "#d32f2f",
//               opacity: 0.05 + i * 0.015,
//               left: `${Math.sin(i) * 30 + 50}%`,
//               top: `${10 + i * 5}%`,
//               animation: `float ${8 + i * 0.5}s ease-in-out infinite`,
//               animationDelay: `${i * 0.3}s`,
//               pointerEvents: "none",
//               transform: "translateX(-50%)",
//             }}
//           >
//             🩸
//           </div>
//         ))}

//         <div
//           style={{
//             minHeight: "100vh",
//             display: "flex",
//             flexDirection: "column",
//             alignItems: "center",
//             justifyContent: "center",
//             padding: "40px 20px",
//             textAlign: "center",
//             position: "relative",
//             zIndex: 10,
//           }}
//         >
//           {/* Subtle Red Gradient Overlay */}
//           <div
//             style={{
//               position: "absolute",
//               top: 0,
//               left: 0,
//               right: 0,
//               height: "60%",
//               background: "radial-gradient(circle at top center, #ffebee 0%, transparent 70%)",
//               opacity: 0.7,
//               zIndex: -1,
//             }}
//           />

//           <h1
//             style={{
//               fontSize: "clamp(90px, 12vw, 160px)",
//               fontWeight: "900",
//               color: "#d32f2f",
//               margin: "0 0 40px 0",
//               letterSpacing: "-6px",
//               textShadow: "6px 8px 20px rgba(211,47,47,0.4)",
//               lineHeight: "1",
//             }}
//           >
//             CODE RED
//           </h1>

//           <p
//             style={{
//               fontSize: "clamp(28px, 4vw, 44px)",
//               fontWeight: "600",
//               marginBottom: "100px",
//               maxWidth: "1000px",
//               lineHeight: "1.5",
//             }}
//           >
//             Emergency Blood Donor Connection Platform
//           </p>

//           <div
//             style={{
//               display: "flex",
//               flexDirection: "column",
//               gap: "50px",
//               alignItems: "center",
//               width: "100%",
//               maxWidth: "600px",
//             }}
//           >
//             <Link
//               to="/auth?role=hospital"
//               style={buttonStyle("#d32f2f", "white")}
//             >
//               I Need Blood
//             </Link>

//             <Link
//               to="/auth?role=donor"
//               style={buttonStyle("white", "#d32f2f", "12px solid #d32f2f")}
//             >
//               I Want to Donate
//             </Link>

//             <Link
//               to="/auth?role=hospital-admin"
//               style={buttonStyle("#1976d2", "white")}
//             >
//               Hospital Admin Login
//             </Link>
//           </div>

//           <p
//             style={{
//               marginTop: "120px",
//               fontSize: "26px",
//               maxWidth: "1100px",
//               lineHeight: "1.8",
//               color: "#444",
//             }}
//           >
//             Instantly connect patients and hospitals with verified nearby blood donors during critical emergencies.
//             <br />
//             <strong style={{ color: "#d32f2f" }}>Every second counts. Be the lifeline someone needs today.</strong>
//           </p>

//           {/* Emergency Helpline Card */}
//           <div
//             style={{
//               marginTop: "100px",
//               padding: "40px 50px",
//               background: "white",
//               borderRadius: "32px",
//               boxShadow: "0 20px 60px rgba(211,47,47,0.2)",
//               maxWidth: "700px",
//               borderLeft: "10px solid #d32f2f",
//             }}
//           >
//             <h3
//               style={{
//                 fontSize: "32px",
//                 color: "#d32f2f",
//                 marginBottom: "30px",
//                 fontWeight: "800",
//               }}
//             >
//               📞 Emergency Helpline (Toll Free)
//             </h3>
//             <div style={{ fontSize: "24px", lineHeight: "1.8", color: "#333" }}>
//               <p>
//                 National Blood Helpline: <strong>1800-180-1111</strong>
//               </p>
//               <p>
//                 State Blood Helpline: <strong>104</strong> (Most States)
//               </p>
//               <p>
//                 NBTC India: <strong>011-23340288</strong>
//               </p>
//             </div>
//             <p
//               style={{
//                 fontSize: "20px",
//                 color: "#666",
//                 marginTop: "25px",
//                 fontStyle: "italic",
//               }}
//             >
//               Call immediately for urgent blood requirement or donor assistance.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* ================= REST OF SECTIONS (Keep as is) ================= */}
//       {/* Your existing sections code remains unchanged */}
//       {/* Features, Blood Types, Animations etc. – already perfect! */}

//       <style jsx>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0) rotate(0deg); }
//           50% { transform: translateY(-30px) rotate(5deg); }
//         }
//       `}</style>
//     </div>
//   );
// };

// /* ================= STYLES ================= */
// const buttonStyle = (bg, color, border = "none") => ({
//   width: "100%",
//   padding: "32px",
//   fontSize: "32px",
//   fontWeight: "800",
//   backgroundColor: bg,
//   color,
//   border,
//   borderRadius: "28px",
//   textDecoration: "none",
//   textAlign: "center",
//   boxShadow: "0 18px 50px rgba(0,0,0,0.25)",
//   transition: "all 0.4s ease",
//   transform: "translateY(0)",
// });

// export default Landing;