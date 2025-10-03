import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav
      className="navbar"
      style={{
        padding: '15px',
        display: 'flex',
        justifyContent: 'center',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'linear-gradient(135deg, #0D1B2A, #1B263B, #415A77, #778DA9)', 
        backgroundSize: '400% 400%',
        animation: 'gradientMove 12s ease infinite',
        boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
      }}
    >
      <ul
        style={{
          listStyle: 'none',
          display: 'flex',
          gap: '30px',
          margin: 0,
          padding: 0,
        }}
      >
        {[
          { to: '/', label: 'About Me' },
          { to: '/skills', label: 'Skills' },
          { to: '/projects', label: 'Projects' },
          { to: '/plans', label: 'Plans' },
        ].map((item, idx) => (
          <li key={idx} className="nav-item">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'nav-link active-link' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }

          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-6px); }
            100% { transform: translateY(0px); }
          }

          .nav-link {
            color: #fff;
            text-decoration: none;
            font-size: 18px;
            font-weight: 500;
            transition: transform 0.4s ease, text-shadow 0.4s ease, color 0.3s ease;
            display: inline-block;
            animation: float 4s ease-in-out infinite;
          }

          .nav-link:hover {
            transform: scale(1.2) rotate(-3deg);
            text-shadow: 0 0 10px rgba(255,255,255,0.9);
            color: #64ffda;
          }

          .active-link {
            color: #64ffda !important;
            border-bottom: 2px solid #64ffda;
            padding-bottom: 2px;
            text-shadow: 0 0 8px rgba(100, 255, 218, 0.9);
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
