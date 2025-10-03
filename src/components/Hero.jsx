import React, { useEffect, useState } from 'react';
import profilePic from '../assets/gee profile.jpg'; // Assume a profile picture asset

const Hero = () => {
  const [greeting, setGreeting] = useState('Welcome to my portfolio!');

  useEffect(() => {
    const hour = new Date().getHours();
    const timeBasedGreeting =
      hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    setGreeting(`${timeBasedGreeting}! I'm Gloria Mbilinyi, passionate about building data-driven solutions.`);
  }, []);

  return (
    <section
      className="hero fade-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '50px 20px',
        background: 'linear-gradient(to right, #0a192f, #112240)', // Tech blues
        color: '#fff',
        minHeight: '60vh',
      }}
    >
      <img
        src={profilePic}
        alt="Gloria Mbilinyi"
        style={{
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          objectFit: 'cover',
          marginRight: '40px',
          boxShadow: '0 4px 8px rgba(100, 255, 218, 0.2)',
        }}
      />
      <div>
        <h1 style={{ fontSize: '3em', margin: 0 }}>{greeting}</h1>
        <p style={{ fontSize: '1.2em' }}>
          Computer Engineering Student at DIT University | Future Data Engineer
        </p>
      </div>
    </section>
  );
};

export default Hero;
