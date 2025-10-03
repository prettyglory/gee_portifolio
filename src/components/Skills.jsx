import React, { useState } from 'react';

const Skills = () => {
  const skills = {
    "Data Engineering": ["ETL Pipelines", "SQL / NoSQL", "Python", "Data Analytics", "Cloud Technologies"],
    "Computer Networking": ["LAN / WAN Setup", "IP Addressing & Subnetting", "Routing & Switching", "Network Troubleshooting"],
    "Computer Maintenance": ["Hardware & Software Troubleshooting", "OS Installation", "System Upgrades & Backups", "Performance Optimization"],
    "Artificial Intelligence": ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "AI Model Deployment"]
  };

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tilt, setTilt] = useState({});

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;
    const rotateX = ((y - centerY) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * 5;
    setTilt((prev) => ({ ...prev, [index]: `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)` }));
  };

  const handleMouseLeave = (index) => {
    setHoveredIndex(null);
    setTilt((prev) => ({ ...prev, [index]: 'rotateX(0deg) rotateY(0deg)' }));
  };

  // Dark blue theme
  const cardBackground = 'rgba(30, 40, 70, 0.8)';
  const hoverBackground = 'rgba(50, 80, 140, 0.9)';

  return (
    <section
      id="skills"
      style={{
        padding: '60px 20px',
        background: 'linear-gradient(135deg, #0F2027, #203A43, #2C5364)', // dark blue gradient
        color: '#fff',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '50px', fontSize: '36px' }}>My Skills</h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
      }}>
        {Object.entries(skills).map(([category, items], idx) => (
          <div
            key={idx}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseMove={(e) => handleMouseMove(e, idx)}
            onMouseLeave={() => handleMouseLeave(idx)}
            style={{
              background: hoveredIndex === idx ? hoverBackground : cardBackground,
              padding: '25px',
              borderRadius: '15px',
              boxShadow: hoveredIndex === idx ? '0 12px 25px rgba(38,208,206,0.3)' : '0 6px 15px rgba(0,0,0,0.3)',
              transform: hoveredIndex === idx ? tilt[idx] : 'rotateX(0deg) rotateY(0deg)',
              transition: 'all 0.3s ease',
            }}
          >
            <h3 style={{ textAlign: 'center', marginBottom: '20px', fontSize: '22px', color: '#64ffda' }}>{category}</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {items.map((item, i) => (
                <li key={i} style={{
                  padding: '10px',
                  borderRadius: '10px',
                  background: 'rgba(80, 120, 180, 0.3)',
                  textAlign: 'center',
                  color: '#fff',
                  fontWeight: 'bold',
                  transition: 'background 0.3s',
                }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
