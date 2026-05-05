import React from 'react';
import HamburgerMenu from '../components/Sidebar';

const Booking: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', overflowX: 'hidden', background: '#f9f9f9' }}>
      <HamburgerMenu />
      <div style={{ padding: '20px', width: '100%' }}>
        <h1 style={{ color: '#333', fontSize: '32px', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>Book a Service</h1>
        <p style={{ fontSize: '16px', lineHeight: '1.8', textAlign: 'center', marginBottom: '30px', color: '#555' }}>
          Fill out the form below to request a quote or book a service. You can also contact us directly!
        </p>

        {/* Map and Contact Details Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', flexWrap: 'wrap' }}>
          {/* Map */}
          <div style={{ flex: '1', minWidth: '300px', height: '300px', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
            <iframe
              title="Midrand Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14363.77455507363!2d28.126285!3d-25.975218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e956f5c5b6b6b6b%3A0x6b6b6b6b6b6b6b6b!2sMidrand!5e0!3m2!1sen!2sza!4v1690000000000!5m2!1sen!2sza"
              width="100%"
              height="100%"
              style={{ border: '0' }}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </div>

          {/* Contact Details */}
          <div style={{ flex: '1', minWidth: '300px', padding: '20px', marginLeft: '20px', background: '#fff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
            <h2 style={{ fontSize: '20px', color: '#333', marginBottom: '15px', fontWeight: 'bold' }}>Contact Us</h2>
            <p style={{ fontSize: '16px', color: '#555', marginBottom: '10px' }}>
              <strong>Phone:</strong> +27 12 345 6789
            </p>
            <p style={{ fontSize: '16px', color: '#555', marginBottom: '10px' }}>
              <strong>Email:</strong> info@FreshSpace.co.za
            </p>
            <p style={{ fontSize: '14px', color: '#777' }}>
              Feel free to reach out to us for any inquiries or assistance with your booking.
            </p>
          </div>
        </div>

        {/* Booking Form */}
        <form style={{ marginTop: '20px', maxWidth: '500px', margin: '0 auto' }}>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="name" style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#333' }}>Name:</label>
            <input type="text" id="name" name="name" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#333' }}>Email:</label>
            <input type="email" id="email" name="email" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <label htmlFor="service" style={{ display: 'block', marginBottom: '5px', fontSize: '14px', color: '#333' }}>Service:</label>
            <select id="service" name="service" style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}>
              <option value="car-cleaning">Car Cleaning</option>
              <option value="mattress-cleaning">Mattress & Couch Cleaning</option>
              <option value="window-cleaning">Window Cleaning</option>
              <option value="gutter-cleaning">Gutter Cleaning</option>
              <option value="housekeeping">Housekeeping</option>
            </select>
          </div>
          <button
            type="submit"
            style={{
              backgroundColor: '#333',
              color: '#fff',
              padding: '12px 20px',
              border: 'none',
              borderRadius: '5px',
              width: '100%',
              fontSize: '16px',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
            }}
          >
            Submit
          </button>
        </form>
      </div>

      {/* Responsive Styles */}
      <style>
        {`
          @media (max-width: 768px) {
            h1 {
              font-size: 28px;
            }
            p {
              font-size: 14px;
            }
            form {
              width: 90%;
            }
            div[style*="flex"] {
              flex-direction: column;
              align-items: center;
            }
            div[style*="minWidth: '300px'"] {
              margin-left: 0;
              margin-bottom: 20px;
            }
          }

          @media (max-width: 480px) {
            h1 {
              font-size: 24px;
              margin-bottom: 15px;
            }
            p {
              font-size: 12px;
            }
            form {
              width: 100%;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Booking;
