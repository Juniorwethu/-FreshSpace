import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const HamburgerMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div>
      <button
        onClick={toggleMenu}
        style={{
          backgroundColor: 'transparent',
          color: '#000',
          border: 'none',
          cursor: 'pointer',
          fontSize: '24px',
          position: 'fixed',
          top: '10px',
          left: '10px',
          zIndex: 1000,
        }}
      >
        ☰
      </button>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999,
          }}
          onClick={toggleMenu}
        >
          <nav
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '250px',
              height: '100%',
              backgroundColor: '#fff',
              padding: '20px',
              boxShadow: '2px 0 5px rgba(0, 0, 0, 0.3)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ padding: '10px 0' }}>
                <Link to="/" style={{ color: '#000', textDecoration: 'none' }}>
                  Home
                </Link>
              </li>
              <li style={{ padding: '10px 0' }}>
                <Link to="/about" style={{ color: '#000', textDecoration: 'none' }}>
                  About
                </Link>
              </li>
              <li style={{ padding: '10px 0' }}>
                <Link to="/services" style={{ color: '#000', textDecoration: 'none' }}>
                  Services
                </Link>
              </li>
              
          
              <li style={{ padding: '10px 0' }}>
                <Link to="/booking" style={{ color: '#000', textDecoration: 'none' }}>
                  Booking
                </Link>
              </li>
              <li style={{ padding: '10px 0' }}>
                <Link to="/faq" style={{ color: '#000', textDecoration: 'none' }}>
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
};

export default HamburgerMenu;
