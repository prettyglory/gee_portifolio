// components/About.js
import React, { useState } from 'react';

const About = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e, idx) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePos({ x, y, idx });
  };

  const handleMouseLeave = () => setMousePos({ x: 0, y: 0, idx: -1 });

  return (
    <section
      id="about"
      style={{
        padding: '60px 20px',
        color: '#fff',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0F2027, #203A43, #2C5364)', // Dark blue gradient
        backgroundSize: '300% 300%',
        animation: 'gradientAnimation 15s ease infinite',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* About Me */}
      <div style={{ maxWidth: '800px', textAlign: 'center', marginBottom: '50px', animation: 'floatEffect 6s ease-in-out infinite' }}>
        <h2 style={{ color: '#fff', marginBottom: '20px', fontSize: '36px' }}>About Me</h2>
        <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
          I’m <strong>Glory Mbilinyi</strong>, a passionate <strong>Computer Engineering student at DIT University</strong> with a strong focus on <strong>Data Engineering, Artificial Intelligence, Computer Networking, and Computer Maintenance</strong>.
        </p>
        <p style={{ fontSize: '18px', marginTop: '15px' }}>
          I enjoy solving real-world problems through <strong>data-driven solutions</strong> and <strong>AI-powered systems</strong>, while ensuring the reliability of hardware and networks. My versatility allows me to move seamlessly from building scalable ETL pipelines to configuring networks, troubleshooting systems, and developing intelligent models.
        </p>
      </div>

      {/* Specialty Cards */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        maxWidth: '1000px',
        marginBottom: '50px',
      }}>
        {specialties.map((item, idx) => {
          const isActive = mousePos.idx === idx;
          return (
            <div
              key={idx}
              onMouseMove={(e) => handleMouseMove(e, idx)}
              onMouseLeave={handleMouseLeave}
              style={{
                ...cardStyle,
                transform: isActive ?
                  `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg) scale(1.08)` :
                  'rotateY(0deg) rotateX(0deg) scale(1)',
                boxShadow: isActive
                  ? '0 0 25px rgba(255, 255, 255, 0.5), 0 0 40px rgba(38, 208, 206, 0.6)' // aqua-blue glow
                  : cardStyle.boxShadow,
                animation: `${idx % 2 === 0 ? 'slideInLeft' : 'slideInRight'} 1s ease forwards ${idx * 0.2}s, floatEffect 6s ease-in-out infinite`,
              }}
            >
              <h3 style={{ ...cardTitle, color: isActive ? '#fffb' : '#fff' }}>{item.title}</h3>
              <p style={{ ...cardText, color: isActive ? '#fffb' : '#e0e0e0' }}>{item.description}</p>
            </div>
          );
        })}
      </div>

      {/* Vision & Mission */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        maxWidth: '1000px',
      }}>
        {[{
          title: 'Vision',
          text: 'To become a well-rounded engineer who bridges AI, Data, and Infrastructure, creating technologies that make a real impact.'
        }, {
          title: 'Mission',
          text: 'Build scalable data solutions.\nDevelop AI-powered systems.\nMaintain reliable networks and systems.\nContinuously learn and innovate.'
        }].map((item, idx) => {
          const isActive = mousePos.idx === idx + specialties.length;
          return (
            <div
              key={idx}
              onMouseMove={(e) => handleMouseMove(e, idx + specialties.length)}
              onMouseLeave={handleMouseLeave}
              style={{
                ...cardStyle,
                transform: isActive ?
                  `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg) scale(1.08)` :
                  'rotateY(0deg) rotateX(0deg) scale(1)',
                boxShadow: isActive
                  ? '0 0 25px rgba(255, 255, 255, 0.5), 0 0 40px rgba(26, 41, 128, 0.6)' // navy blue glow
                  : cardStyle.boxShadow,
                animation: `slideInCenter 1s ease forwards ${idx * 0.2}s, floatEffect 6s ease-in-out infinite`,
              }}
            >
              <h3 style={{ ...cardTitle, color: isActive ? '#fffb' : '#fff' }}>{item.title}</h3>
              <p style={{ ...cardText, color: isActive ? '#fffb' : '#e0e0e0', whiteSpace: 'pre-line' }}>{item.text}</p>
            </div>
          );
        })}
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes floatEffect {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
          100% { transform: translateY(0px); }
        }

        @keyframes slideInLeft {
          0% { transform: translateX(-100px) scale(0.9); opacity: 0; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }

        @keyframes slideInRight {
          0% { transform: translateX(100px) scale(0.9); opacity: 0; }
          100% { transform: translateX(0) scale(1); opacity: 1; }
        }

        @keyframes slideInCenter {
          0% { transform: translateY(50px) scale(0.9); opacity: 0; }
          100% { transform: translateY(0) scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

// Specialties
const specialties = [
  {
  title: 'Data Engineer',
  description: 'Designing and implementing data models, performing data analysis and visualization, integrating diverse data sources, and managing SQL/NoSQL databases on cloud platforms.'
},
  {
    title: 'AI Enthusiast',
    description: 'Exploring machine learning, deep learning, NLP, and computer vision to create innovative solutions.'
  },
  {
    title: 'Networking Specialist',
    description: 'Configuring and troubleshooting LAN/WAN, routing & switching, and ensuring secure network communication.'
  },
 {
  title: 'Web Developer',
  description: 'Designing, developing, and maintaining responsive web applications, implementing front-end and back-end solutions, and optimizing performance and user experience.'
}
];

// Card Styles
const cardStyle = {
  backgroundColor: 'rgba(0,0,0,0.4)',
  padding: '25px',
  borderRadius: '15px',
  width: '300px',
  textAlign: 'center',
  boxShadow: '0 8px 20px rgba(255, 255, 255, 0.1)',
  cursor: 'pointer',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease, color 0.3s ease',
  opacity: 0,
};
const cardTitle = {
  color: '#fff',
  marginBottom: '15px',
  fontSize: '22px',
};
const cardText = {
  color: '#e0e0e0',
  fontSize: '16px',
  lineHeight: '1.6',
};

export default About;
