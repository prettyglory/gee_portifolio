// components/Plans.js
import React from 'react';

const Plans = () => {
  const plans = [
    {
      icon: '🚀',
      text: 'Advance in AI-driven Data Engineering by building intelligent and automated ETL pipelines.',
    },
    {
      icon: '💡',
      text: 'Contribute to open-source AI and data projects to share knowledge and collaborate globally.',
    },
    {
      icon: '☁️',
      text: 'Explore advanced cloud architectures for scalable and secure big data solutions.',
    },
    {
      icon: '🌐',
      text: 'Deepen expertise in Computer Networking, focusing on network automation and cybersecurity.',
    },
    {
      icon: '🛠️',
      text: 'Continue mastering Computer Maintenance by developing advanced troubleshooting and preventive techniques.',
    },
  ];

  return (
    <section
      id="plans"
      style={{
        padding: '60px 20px',
        color: '#fff',
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a192f, #112240, #1e3a8a)',
        backgroundSize: '300% 300%',
        animation: 'gradientAnimation 15s ease infinite',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <h2 style={{ fontSize: '36px', marginBottom: '40px' }}>Future Plans</h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: '800px', width: '100%' }}>
        {plans.map((plan, idx) => (
          <li
            key={idx}
            style={{
              marginBottom: '20px',
              background: 'rgba(17, 34, 64, 0.6)', // navy overlay
              padding: '20px 25px',
              borderRadius: '12px',
              color: '#64ffda', // teal accent
              fontSize: '18px',
              lineHeight: '1.6',
              boxShadow: '0 6px 15px rgba(0,0,0,0.3)',
              transform: 'translateY(40px)',
              opacity: 0,
              animation: `fadeSlideUp 0.8s ease forwards ${idx * 0.3}s`,
              transition: 'transform 0.4s ease, background 0.4s ease, color 0.4s ease, box-shadow 0.4s ease',
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left - rect.width / 2;
              const y = e.clientY - rect.top - rect.height / 2;
              e.currentTarget.style.transform = `perspective(600px) rotateX(${-y / 30}deg) rotateY(${x / 30}deg) scale(1.05)`;
              e.currentTarget.style.background = 'rgba(22, 45, 90, 0.8)'; // deeper navy glow
              e.currentTarget.style.color = '#64ffda';
              e.currentTarget.style.boxShadow = '0 0 20px rgba(100, 255, 218, 0.5), 0 0 40px rgba(37, 99, 235, 0.3)'; // teal + blue glow
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.background = 'rgba(17, 34, 64, 0.6)';
              e.currentTarget.style.color = '#64ffda';
              e.currentTarget.style.boxShadow = '0 6px 15px rgba(0,0,0,0.3)';
            }}
          >
            <span style={{ fontSize: '22px', marginRight: '10px' }}>{plan.icon}</span>
            {plan.text}
          </li>
        ))}
      </ul>

      {/* Animations */}
      <style>{`
        @keyframes gradientAnimation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes fadeSlideUp {
          0% { transform: translateY(40px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Plans;
