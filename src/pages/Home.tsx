import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: '#f9f9f9', minHeight: '100vh' }}>
      {/* Hamburger Menu */}
      <div
        style={{
          position: 'fixed',
          top: '20px',
          left: '20px',
          zIndex: 1000,
          cursor: 'pointer',
          background: '#333',
          padding: '10px',
          borderRadius: '5px',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        }}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <div style={{ width: '25px', height: '3px', background: '#fff', marginBottom: '5px' }}></div>
        <div style={{ width: '25px', height: '3px', background: '#fff', marginBottom: '5px' }}></div>
        <div style={{ width: '25px', height: '3px', background: '#fff' }}></div>
      </div>

      {/* Sidebar Menu */}
      {menuOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '250px',
            height: '100%',
            background: '#333',
            color: '#fff',
            padding: '20px',
            boxShadow: '2px 0 5px rgba(0, 0, 0, 0.2)',
            zIndex: 999,
          }}
        >
          <button
            style={{
              background: 'transparent',
              border: 'none',
              color: '#fff',
              fontSize: '20px',
              cursor: 'pointer',
              marginBottom: '20px',
            }}
            onClick={() => setMenuOpen(false)}
          >
            &times;
          </button>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '15px', cursor: 'pointer' }} onClick={() => navigate('/')}>
              Home
            </li>
            <li style={{ marginBottom: '15px', cursor: 'pointer' }} onClick={() => navigate('/about')}>
              About
            </li>
            <li style={{ marginBottom: '15px', cursor: 'pointer' }} onClick={() => navigate('/services')}>
              Services
            </li>
            <li style={{ marginBottom: '15px', cursor: 'pointer' }} onClick={() => navigate('/booking')}>
              Booking
            </li>
            <li style={{ cursor: 'pointer' }} onClick={() => navigate('/contact')}>
              Contact
            </li>
          </ul>
        </div>
      )}

      <div
        style={{
          marginLeft: menuOpen ? '250px' : '0',
          padding: '20px',
          width: '100%',
          background: '#ffffff',
          color: '#333',
          boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          transition: 'margin-left 0.3s',
        }}
      >
        {/* Hero Section */}
        <header
          style={{
            textAlign: 'center',
            padding: '40px 20px',
            background: 'linear-gradient(135deg, #333, #555)',
            color: '#fff',
            borderRadius: '10px',
            marginBottom: '40px',
          }}
        >
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '20px' }}>
            Welcome to FreshSpace Cleaning
          </h1>
          <p style={{ fontSize: '16px', lineHeight: '1.8', maxWidth: '90%', margin: '0 auto', color: '#ccc' }}>
            Experience premium cleaning services tailored to your needs. Our team of reliable, experienced, and fully
            vetted professionals ensures your home, office, or car sparkles like new. Choose from weekly, bi-weekly, or
            one-off services to suit your schedule.
          </p>
          <div style={{ marginTop: '20px' }}>
            <button
              style={{
                backgroundColor: '#000',
                color: '#fff',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                marginRight: '10px',
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              onClick={() => navigate('/booking')}
            >
              Book Now
            </button>
            <button
              style={{
                backgroundColor: '#555',
                color: '#fff',
                padding: '10px 20px',
                border: 'none',
                borderRadius: '5px',
                fontSize: '14px',
                cursor: 'pointer',
                boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              }}
              onClick={() => navigate('/services')}
            >
              View Services
            </button>
          </div>
        </header>

        {/* Services Section */}
        <section style={{ marginTop: '40px' }}>
          <h2 style={{ textAlign: 'center', color: '#333', fontSize: '24px', marginBottom: '20px' }}>
            Our Services
          </h2>

          {/* Star Cards */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '20px',
              marginBottom: '40px',
              padding: '0 10px',
            }}
          >
            {/* Star Card 1 */}
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                width: '300px',
              }}
            >
              <img
                src="/sprat+cloth.JPG"
                alt="Sprat and Cloth"
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  marginBottom: '15px',
                }}
              />
              <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '10px' }}>Top-Quality Cleaning</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>
                We use the best tools and techniques to ensure every corner sparkles.
              </p>
            </div>

            {/* Star Card 2 */}
            <div
              style={{
                backgroundColor: '#fff',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                width: '300px',
              }}
            >
              <img
                src="/cleaningsupplies.JPG"
                alt="Cleaning Supplies"
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover',
                  borderRadius: '10px',
                  marginBottom: '15px',
                }}
              />
              <h3 style={{ fontSize: '18px', color: '#333', marginBottom: '10px' }}>Eco-Friendly Supplies</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>
                Our cleaning products are safe for your family and the environment.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '20px',
              padding: '0 10px',
            }}
          >
            {/* Card 1 */}
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <i className="fas fa-home" style={{ fontSize: '40px', color: '#333' }}></i>
              <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#333', fontSize: '18px' }}>
                Housekeeping
              </p>
              <p style={{ fontSize: '14px', color: '#555', marginBottom: '15px' }}>
                Weekly, Bi-Weekly & One-Off Visits
              </p>
              <button
                style={{
                  backgroundColor: '#333',
                  color: '#fff',
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                }}
                onClick={() => navigate('/services')}
              >
                Learn More
              </button>
            </div>

            {/* Card 2 */}
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <i className="fas fa-car" style={{ fontSize: '40px', color: '#333' }}></i>
              <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#333', fontSize: '18px' }}>
                Car Washing
              </p>
              <p style={{ fontSize: '14px', color: '#555', marginBottom: '15px' }}>
                Professional car cleaning services
              </p>
              <button
                style={{
                  backgroundColor: '#333',
                  color: '#fff',
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                }}
                onClick={() => navigate('/services')}
              >
                Learn More
              </button>
            </div>

            {/* Card 3 */}
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '10px',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                padding: '20px',
                textAlign: 'center',
                transition: 'transform 0.3s, box-shadow 0.3s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.2)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              <i className="fas fa-bed" style={{ fontSize: '40px', color: '#333' }}></i>
              <p style={{ marginTop: '15px', fontWeight: 'bold', color: '#333', fontSize: '18px' }}>
                Mattress & Couch Cleaning
              </p>
              <p style={{ fontSize: '14px', color: '#555', marginBottom: '15px' }}>
                Deep cleaning for your furniture
              </p>
              <button
                style={{
                  backgroundColor: '#333',
                  color: '#fff',
                  padding: '10px 15px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                }}
                onClick={() => navigate('/services')}
              >
                Learn More
              </button>
            </div>
          </div>
        </section>

        {/* Vertical Image Loop */}
        <section style={{ marginTop: '40px', position: 'relative', height: '300px', overflow: 'hidden' }}>
          <div
            style={{
              display: 'flex',
              gap: '20px', // Add space between images
              animation: 'horizontalScroll 60s linear infinite', // Horizontal scroll with infinite loop
            }}
          >
            <img
              src="/sprat+cloth.JPG"
              alt="Sprat and Cloth"
              style={{ width: '300px', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
            />
            <img
              src="/cleaningsupplies.JPG"
              alt="Cleaning Supplies"
              style={{ width: '300px', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
            />
            <img
              src="/IMG_3926.JPG"
              alt="Cleaning in Action"
              style={{ width: '300px', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
            />
            {/* Duplicate images for seamless infinite scrolling */}
            <img
              src="/sprat+cloth.JPG"
              alt="Sprat and Cloth"
              style={{ width: '300px', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
            />
            <img
              src="/cleaningsupplies.JPG"
              alt="Cleaning Supplies"
              style={{ width: '300px', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
            />
            <img
              src="/IMG_3926.JPG"
              alt="Cleaning in Action"
              style={{ width: '300px', height: '100%', objectFit: 'cover', borderRadius: '10px' }}
            />
          </div>
        </section>

        {/* Why Choose Us */}
        <section style={{ marginTop: '60px', textAlign: 'center' }}>
          <h2 style={{ color: '#333', fontSize: '24px', marginBottom: '20px' }}>Why Choose Us</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '20px',
              justifyContent: 'center',
              padding: '0 10px',
            }}
          >
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '50%',
                width: '150px',
                height: '150px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                margin: '0 auto',
              }}
            >
              <i className="fas fa-user-check" style={{ fontSize: '30px', color: '#333' }}></i>
              <p style={{ marginTop: '10px', fontSize: '14px', color: '#555' }}>Vetted & Reliable</p>
            </div>
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '50%',
                width: '150px',
                height: '150px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                margin: '0 auto',
              }}
            >
              <i className="fas fa-calendar-alt" style={{ fontSize: '30px', color: '#333' }}></i>
              <p style={{ marginTop: '10px', fontSize: '14px', color: '#555' }}>Flexible Scheduling</p>
            </div>
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '50%',
                width: '150px',
                height: '150px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                margin: '0 auto',
              }}
            >
              <i className="fas fa-tags" style={{ fontSize: '30px', color: '#333' }}></i>
              <p style={{ marginTop: '10px', fontSize: '14px', color: '#555' }}>Competitive Prices</p>
            </div>
            <div
              style={{
                backgroundColor: '#f9f9f9',
                borderRadius: '50%',
                width: '150px',
                height: '150px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                margin: '0 auto',
              }}
            >
              <i className="fas fa-shield-alt" style={{ fontSize: '30px', color: '#333' }}></i>
              <p style={{ marginTop: '10px', fontSize: '14px', color: '#555' }}>Insured Services</p>
            </div>
          </div>
        </section>
      </div>

      {/* Grey Honeycomb 1 */}
      <div
        style={{
          position: 'absolute',
          top: '50px',
          left: '20px',
          width: '100px',
          height: '100px',
          background: 'grey',
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          opacity: 0.5,
        }}
      ></div>

      {/* Grey Honeycomb 2 */}
      <div
        style={{
          position: 'absolute',
          top: '300px',
          right: '50px',
          width: '150px',
          height: '150px',
          background: 'grey',
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          opacity: 0.5,
        }}
      ></div>

      {/* Grey Honeycomb 3 */}
      <div
        style={{
          position: 'absolute',
          bottom: '100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '120px',
          height: '120px',
          background: 'grey',
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          opacity: 0.5,
        }}
      ></div>

      {/* Responsive Styles */}
      <style>
        {`
          @keyframes horizontalScroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%); /* Move the entire width of the images */
            }
          }

          @media (max-width: 768px) {
            header {
              padding: 30px 15px;
            }
            header h1 {
              font-size: 24px;
            }
            header p {
              font-size: 14px;
            }
            button {
              font-size: 12px;
              padding: 8px 15px;
            }
          }

          @media (max-width: 480px) {
            header {
              padding: 20px 10px;
            }
            header h1 {
              font-size: 20px;
            }
            header p {
              font-size: 12px;
            }
            button {
              font-size: 10px;
              padding: 6px 10px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Home;
