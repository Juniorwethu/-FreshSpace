import React from 'react';
import HamburgerMenu from '../components/Sidebar';

const FAQ: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', overflowX: 'hidden', background: '#f9f9f9' }}>
      <HamburgerMenu />
      <div style={{ padding: '20px', width: '100%' }}>
        <h1 style={{ color: '#007bff', fontSize: '36px', textAlign: 'center', marginBottom: '30px', fontWeight: 'bold' }}>Frequently Asked Questions</h1>
        <div style={{ marginTop: '20px', fontSize: '16px', lineHeight: '1.8', padding: '0 10px' }}>
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '20px',
              marginBottom: '20px',
            }}
          >
            <h3 style={{ color: '#333', marginBottom: '10px' }}>What areas do you serve?</h3>
            <p style={{ color: '#555' }}>We currently serve the Midrand area and surrounding Cities.</p>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '20px',
              marginBottom: '20px',
            }}
          >
            <h3 style={{ color: '#333', marginBottom: '10px' }}>What payment methods do you accept?</h3>
            <p style={{ color: '#555' }}>We only accept credit and debit cards, and EFTs.</p>
          </div>
          <div
            style={{
              background: '#fff',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
              padding: '20px',
            }}
          >
            <h3 style={{ color: '#333', marginBottom: '10px' }}>How does commission-based cleaning work?</h3>
            <p style={{ color: '#555' }}>
              Our cleaners are vetted professionals who earn commissions based on the quality of their work, ensuring
              top-notch service every time.
            </p>
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>
        {`
          @media (max-width: 768px) {
            h1 {
              font-size: 28px;
            }
            h3 {
              font-size: 18px;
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
            h3 {
              font-size: 16px;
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

export default FAQ;
