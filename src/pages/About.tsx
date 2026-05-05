import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import HamburgerMenu from '../components/Sidebar';

const About: React.FC = () => {
  const [stats, setStats] = useState({ clients: 0, cleans: 0, reviews: 0 });
  const navigate = useNavigate(); // Initialize navigate

  useEffect(() => {
    // Simulate animated counters
    const interval = setInterval(() => {
      setStats((prev) => ({
        clients: Math.min(prev.clients + 10, 500),
        cleans: Math.min(prev.cleans + 20, 1200),
        reviews: Math.min(prev.reviews + 5, 300),
      }));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', overflowX: 'hidden', background: '#ffffff' }}>
      <HamburgerMenu />
      <div style={{ padding: '20px', width: '100%' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <img
            src="/freshspace.png"
            alt="FreshSpace Logo"
            style={{ maxWidth: '200px', height: 'auto' }}
          />
        </div>

        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <p style={{ fontSize: '18px', color: '#555', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            At FreshSpace Cleaning, we believe a clean space is a happy space. We provide professional cleaning services
            for homes, offices, and vehicles, ensuring every corner shines.
          </p>
        </div>

        {/* Additional Business Information */}
        <section style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h2 style={{ color: '#333', fontSize: '28px', marginBottom: '20px' }}>About Our Business</h2>
          <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', maxWidth: '800px', margin: '0 auto' }}>
            FreshSpace Cleaning has been a trusted name in the cleaning industry for over a decade. We specialize in
            residential, commercial, and vehicle cleaning, ensuring every space we touch is spotless and refreshed.
          </p>
        </section>

        {/* Animated Stats */}
        <section style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '20px',
              textAlign: 'center',
              width: '200px',
            }}
          >
            <i className="fas fa-users" style={{ fontSize: '40px', color: '#555' }}></i>
            <h2 style={{ fontSize: '32px', color: '#333', margin: '10px 0' }}>{stats.clients}+</h2>
            <p style={{ fontSize: '16px', color: '#555' }}>Happy Clients</p>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '20px',
              textAlign: 'center',
              width: '200px',
            }}
          >
            <i className="fas fa-broom" style={{ fontSize: '40px', color: '#555' }}></i>
            <h2 style={{ fontSize: '32px', color: '#333', margin: '10px 0' }}>{stats.cleans}+</h2>
            <p style={{ fontSize: '16px', color: '#555' }}>Spaces Cleaned</p>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '20px',
              textAlign: 'center',
              width: '200px',
            }}
          >
            <i className="fas fa-star" style={{ fontSize: '40px', color: '#555' }}></i>
            <h2 style={{ fontSize: '32px', color: '#333', margin: '10px 0' }}>{stats.reviews}+</h2>
            <p style={{ fontSize: '16px', color: '#555' }}>Positive Reviews</p>
          </div>
        </section>

        {/* Grey Honeycomb 1 with Image */}
        <div
          style={{
            position: 'absolute',
            top: '100px',
            left: '30px',
            width: '120px',
            height: '120px',
            background: `url('/IMG_3930.JPG') center/cover no-repeat`,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            opacity: 0.8,
          }}
        ></div>

        {/* Grey Honeycomb 2 with Image */}
        <div
          style={{
            position: 'absolute',
            top: '400px',
            right: '20px',
            width: '180px',
            height: '180px',
            background: `url('/IMG_3928.JPG') center/cover no-repeat`,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            opacity: 0.8,
          }}
        ></div>

        {/* Grey Honeycomb 3 with Image */}
        <div
          style={{
            position: 'absolute',
            bottom: '150px',
            left: '40%',
            width: '150px',
            height: '150px',
            background: `url('/IMG_3932.JPG') center/cover no-repeat`,
            clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            opacity: 0.2,
          }}
        ></div>

        {/* Why Choose Us Section */}
        <section>
          <h2 style={{ color: '#333', marginBottom: '20px', textAlign: 'center' }}>Why Choose FreshSpace Cleaning?</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              padding: '0 10px',
            }}
          >
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                animation: 'fadeIn 1s ease-in-out',
              }}
            >
              <i className="fas fa-user-check" style={{ fontSize: '40px', color: '#555' }}></i>
              <h3 style={{ marginTop: '15px', fontSize: '18px', color: '#333' }}>Reliable & Vetted Staff</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>
                Our commission-based cleaners are carefully selected and trained to deliver consistent, high-quality
                results.
              </p>
            </div>
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                animation: 'fadeIn 1.5s ease-in-out',
              }}
            >
              <i className="fas fa-calendar-alt" style={{ fontSize: '40px', color: '#555' }}></i>
              <h3 style={{ marginTop: '15px', fontSize: '18px', color: '#333' }}>Flexible Services</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>
                We cater to your schedule with weekly, bi-weekly, or one-off cleaning — because we know every home and
                business is unique.
              </p>
            </div>
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                animation: 'fadeIn 2s ease-in-out',
              }}
            >
              <i className="fas fa-shield-alt" style={{ fontSize: '40px', color: '#555' }}></i>
              <h3 style={{ marginTop: '15px', fontSize: '18px', color: '#333' }}>Professional & Safe</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>
                All our cleaners use top-quality equipment and cleaning products, ensuring safety for your family,
                staff, and property.
              </p>
            </div>
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                animation: 'fadeIn 2.5s ease-in-out',
              }}
            >
              <i className="fas fa-tags" style={{ fontSize: '40px', color: '#555' }}></i>
              <h3 style={{ marginTop: '15px', fontSize: '18px', color: '#333' }}>Transparent Pricing</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>
                Clear rates for every service, with optional add-ons for a fully customized cleaning experience.
              </p>
            </div>
          </div>
        </section>

        {/* Call-to-Action Button */}
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button
            style={{
              backgroundColor: '#333',
              color: '#fff',
              padding: '15px 30px',
              border: 'none',
              borderRadius: '5px',
              fontSize: '18px',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
            onClick={() => navigate('/booking')} // Navigate to the booking page
          >
            Book a Clean Today
          </button>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>
        {`
          @media (max-width: 768px) {
            h1 {
              font-size: 28px;
            }
            h2 {
              font-size: 24px;
            }
            p {
              font-size: 14px;
            }
          }

          @media (max-width: 480px) {
            h1 {
              font-size: 24px;
              margin-bottom: 15px;
            }
            h2 {
              font-size: 20px;
            }
            p {
              font-size: 12px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default About;
