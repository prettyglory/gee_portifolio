// components/Projects.js
import React, { useState } from 'react';
import ragAppImg from '../assets/biopro.png';

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [tilt, setTilt] = useState({});

  const projects = [
    {
      title: 'RAG-Powered Biography App',
      description: 'An AI/ML project using Retrieval-Augmented Generation for dynamic biographies.',
      image: ragAppImg,
      type: 'AI/ML',
    },
    {
      title: 'VirtualBox OS Installations & Networking',
      description: 'Computer maintenance project involving OS setups, networking, and troubleshooting.',
      image: null,
      type: 'Computer Maintenance & Networking',
    },
    {
      title: "Data Analysis & Visualization Dashboard",
      description: "Developed a cloud-based data analysis and visualization dashboard to process and present insights from large datasets, leveraging SQL/NoSQL databases and modern web technologies.",
      image: null,
      type: "Data Engineering"
    },
    {
      title: 'AI Chatbot Development',
      description: 'Developed a conversational AI chatbot using NLP and machine learning.',
      image: null,
      type: 'AI/ML',
    },
  ];

  const handleMouseMove = (e, index) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left;
    const y = e.clientY - card.top;
    const centerX = card.width / 2;
    const centerY = card.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTilt((prev) => ({
      ...prev,
      [index]: `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`,
    }));
  };

  const handleMouseLeave = (index) => {
    setHoveredIndex(null);
    setTilt((prev) => ({
      ...prev,
      [index]: 'rotateX(0deg) rotateY(0deg)',
    }));
  };

  // Updated cool blue/teal gradients
  const cardGradient = 'linear-gradient(135deg, rgba(30, 58, 138, 0.85), rgba(37, 99, 235, 0.85), rgba(17, 94, 89, 0.85))';
  const hoverGradient = 'linear-gradient(135deg, #64ffda, #0a192f)';

  return (
    <section
      id="projects"
      className="fade-in"
      style={{
        padding: '40px 0',
        background: 'linear-gradient(135deg, #0a192f, #112240, #1e3a8a)',
        color: '#fff',
      }}
    >
      <h2 style={{ textAlign: 'center', marginBottom: '30px', color: '#fff' }}>Projects</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseMove={(e) => handleMouseMove(e, index)}
            onMouseLeave={() => handleMouseLeave(index)}
            style={{
              background: hoveredIndex === index ? hoverGradient : cardGradient,
              padding: '20px',
              borderRadius: '15px',
              boxShadow:
                hoveredIndex === index
                  ? '0 0 20px rgba(100, 255, 218, 0.5), 0 0 40px rgba(100, 255, 218, 0.3)'
                  : '0 4px 12px rgba(0,0,0,0.2)',
              border: hoveredIndex === index ? '2px solid #64ffda' : '2px solid transparent',
              transform: hoveredIndex === index ? tilt[index] : 'rotateX(0) rotateY(0)',
              transition: 'all 0.25s ease-in-out',
              cursor: 'pointer',
              color: '#fff',
              perspective: '1000px',
            }}
          >
            {project.image && (
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: '100%',
                  borderRadius: '10px',
                  marginBottom: '15px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                }}
              />
            )}
            <h3 style={{ marginBottom: '10px', color: '#fff' }}>{project.title}</h3>
            <p style={{ marginBottom: '10px', color: '#fff' }}>{project.description}</p>
            <span
              style={{
                display: 'inline-block',
                color: '#ffffffff',
                fontWeight: 'bold',
                fontSize: '14px',
                backgroundColor: 'rgba(0,0,0,0.3)',
                padding: '6px 12px',
                borderRadius: '20px',
                transition: 'all 0.3s ease-in-out',
              }}
            >
              {project.type}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
