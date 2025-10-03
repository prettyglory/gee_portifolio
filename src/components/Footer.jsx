import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaEnvelope, FaGithub, FaLinkedin, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const [showScroll, setShowScroll] = useState(false);

  // Show button when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 200);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll back to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: 'linear-gradient(135deg, #0D1B2A, #1B263B, #415A77, #778DA9)',
        backgroundSize: '400% 400%',
        animation: 'gradientMove 12s ease infinite',
        padding: '25px',
        textAlign: 'center',
        boxShadow: '0 -4px 10px rgba(0, 0, 0, 0.2)',
        position: 'relative',
        color: '#fff',
      }}
    >
      {/* Social Icons */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '30px',
          marginBottom: '15px',
        }}
      >
        {[ 
          { href: "https://wa.me/255755566048", icon: <FaWhatsapp size={32} /> },
          { href: "mailto:gloriambilinyi5@gmail.com", icon: <FaEnvelope size={32} /> },
          { href: "https://github.com/prettyglory", icon: <FaGithub size={32} /> },
          { href: "https://linkedin.com/in/glory-mbilinyi", icon: <FaLinkedin size={32} /> },
        ].map((item, index) => (
          <a
            key={index}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-icon"
          >
            {item.icon}
          </a>
        ))}
      </div>

      {/* Copyright */}
      <p style={{ color: '#fff', fontSize: '14px', marginTop: '10px' }}>
        © {new Date().getFullYear()} Glory Mbilinyi. All Rights Reserved.
      </p>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button
          onClick={scrollToTop}
          className="scroll-btn"
        >
          <FaArrowUp size={20} color="#fff" />
        </button>
      )}

      {/* Styles */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          .footer-icon {
            color: #fff;
            transition: transform 0.4s ease, color 0.4s ease, text-shadow 0.4s ease;
            display: inline-block;
          }

          .footer-icon:hover {
            transform: scale(1.3) rotate(-5deg);
            color: #64ffda;
            text-shadow: 0 0 12px rgba(100, 255, 218, 0.9);
          }

          .scroll-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: linear-gradient(135deg, #1B263B, #415A77, #64ffda);
            border: none;
            padding: 12px;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .scroll-btn:hover {
            transform: scale(1.2) rotate(10deg);
            box-shadow: 0 0 20px rgba(100,255,218,0.6);
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;
