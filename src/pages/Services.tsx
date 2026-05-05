import React from 'react';
import HamburgerMenu from '../components/Sidebar';

const Services: React.FC = () => {
  return (
    <div style={{ position: 'relative', width: '100vw', minHeight: '100vh', overflowX: 'hidden', background: 'linear-gradient(to bottom, #a9a9a9, #dcdcdc)' }}>
      <HamburgerMenu />
      <div style={{ padding: '20px', width: '100%' }}>
        <h1 style={{ color: '#333', fontSize: '32px', textAlign: 'center', marginBottom: '30px', fontWeight: 'bold' }}>Our Services</h1>

        {/* Car Wash Services Table */}
        <h2 style={{ color: '#333', fontSize: '24px', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>Car Wash Services</h2>
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              background: '#fff',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr style={{ background: '#e0e0e0', color: '#333' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Service</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Exterior Wash</td>
                <td style={{ padding: '10px', color: '#777' }}>Includes washing, waxing, and drying the car exterior.</td>
                <td style={{ padding: '10px', color: '#333' }}>R250</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Interior Cleaning</td>
                <td style={{ padding: '10px', color: '#777' }}>Vacuuming, dashboard cleaning, and window cleaning.</td>
                <td style={{ padding: '10px', color: '#333' }}>R500</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', color: '#555' }}>Full Detailing</td>
                <td style={{ padding: '10px', color: '#777' }}>Comprehensive cleaning of both interior and exterior. Includes odor remover.</td>
                <td style={{ padding: '10px', color: '#333' }}>R1260</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mattress & Couch Cleaning Table */}
        <h2 style={{ color: '#333', fontSize: '24px', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>Mattress & Couch Cleaning</h2>
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              background: '#fff',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr style={{ background: '#e0e0e0', color: '#333' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Item</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Single Mattress</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a single-sized mattress.</td>
                <td style={{ padding: '10px', color: '#333' }}>R350</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Double Mattress</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a double-sized mattress.</td>
                <td style={{ padding: '10px', color: '#333' }}>R400</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Queen Mattress</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a queen-sized mattress.</td>
                <td style={{ padding: '10px', color: '#333' }}>R550</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>King Mattress</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a king-sized mattress.</td>
                <td style={{ padding: '10px', color: '#333' }}>R600</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>2-Seater Couch</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a 2-seater couch.</td>
                <td style={{ padding: '10px', color: '#333' }}>R400</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>3-Seater Couch</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a 3-seater couch.</td>
                <td style={{ padding: '10px', color: '#333' }}>R550</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>5-Seater Couch</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a 5-seater couch.</td>
                <td style={{ padding: '10px', color: '#333' }}>R750</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', color: '#555' }}>6-Seater Couch</td>
                <td style={{ padding: '10px', color: '#777' }}>Deep cleaning for a 6-seater couch.</td>
                <td style={{ padding: '10px', color: '#333' }}>R900</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Window & Gutter Cleaning Table */}
        <h2 style={{ color: '#333', fontSize: '24px', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>Window & Gutter Cleaning</h2>
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              background: '#fff',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr style={{ background: '#e0e0e0', color: '#333' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Service</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Price</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Window Cleaning (Small House)</td>
                <td style={{ padding: '10px', color: '#777' }}>Cleaning windows for a small house (up to 10 windows).</td>
                <td style={{ padding: '10px', color: '#333' }}>R500</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Window Cleaning (Medium House)</td>
                <td style={{ padding: '10px', color: '#777' }}>Cleaning windows for a medium house (up to 20 windows).</td>
                <td style={{ padding: '10px', color: '#333' }}>R1000</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Window Cleaning (Large House)</td>
                <td style={{ padding: '10px', color: '#777' }}>Cleaning windows for a large house (more than 20 windows).</td>
                <td style={{ padding: '10px', color: '#333' }}>R1500</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Gutter Cleaning (Small House)</td>
                <td style={{ padding: '10px', color: '#777' }}>Clearing gutters for a small house.</td>
                <td style={{ padding: '10px', color: '#333' }}>R800</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>Gutter Cleaning (Medium House)</td>
                <td style={{ padding: '10px', color: '#777' }}>Clearing gutters for a medium house.</td>
                <td style={{ padding: '10px', color: '#333' }}>R1700</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', color: '#555' }}>Gutter Cleaning (Large House)</td>
                <td style={{ padding: '10px', color: '#777' }}>Clearing gutters for a large house.</td>
                <td style={{ padding: '10px', color: '#333' }}>R2600</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Housekeeping Services Table */}
        <h2 style={{ color: '#333', fontSize: '24px', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>Housekeeping Services</h2>
        <p style={{ fontSize: '16px', color: '#555', lineHeight: '1.8', textAlign: 'center', marginBottom: '20px' }}>
          Our housekeeping services include dusting, vacuuming, mopping, bathroom cleaning, kitchen cleaning, and general tidying up. 
          We ensure your home is spotless and refreshed, tailored to your schedule.
        </p>
        <div style={{ overflowX: 'auto', marginTop: '20px' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              background: '#fff',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
              overflow: 'hidden',
              fontSize: '14px',
            }}
          >
            <thead>
              <tr style={{ background: '#e0e0e0', color: '#333' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Bedrooms</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Description</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Weekly Rate</th>
                <th style={{ padding: '10px', textAlign: 'left' }}>Bi-Weekly Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>1 Bedroom</td>
                <td style={{ padding: '10px', color: '#777' }}>Housekeeping for a 1-bedroom home.</td>
                <td style={{ padding: '10px', color: '#333' }}>R450</td>
                <td style={{ padding: '10px', color: '#555' }}>R500</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>2 Bedrooms</td>
                <td style={{ padding: '10px', color: '#777' }}>Housekeeping for a 2-bedroom home.</td>
                <td style={{ padding: '10px', color: '#333' }}>R900</td>
                <td style={{ padding: '10px', color: '#555' }}>R1000</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>3 Bedrooms</td>
                <td style={{ padding: '10px', color: '#777' }}>Housekeeping for a 3-bedroom home.</td>
                <td style={{ padding: '10px', color: '#333' }}>R1350</td>
                <td style={{ padding: '10px', color: '#555' }}>R1500</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>4 Bedrooms</td>
                <td style={{ padding: '10px', color: '#777' }}>Housekeeping for a 4-bedroom home.</td>
                <td style={{ padding: '10px', color: '#333' }}>R1800</td>
                <td style={{ padding: '10px', color: '#555' }}>R2000</td>
              </tr>
              <tr style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '10px', color: '#555' }}>5 Bedrooms</td>
                <td style={{ padding: '10px', color: '#777' }}>Housekeeping for a 5-bedroom home.</td>
                <td style={{ padding: '10px', color: '#333' }}>R2250</td>
                <td style={{ padding: '10px', color: '#555' }}>R2500</td>
              </tr>
              <tr>
                <td style={{ padding: '10px', color: '#555' }}>6+ Bedrooms</td>
                <td style={{ padding: '10px', color: '#777' }}>Housekeeping for a home with 6 or more bedrooms.</td>
                <td style={{ padding: '10px', color: '#333' }}>R3150</td>
                <td style={{ padding: '10px', color: '#555' }}>R3500</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>
        {`
          @media (max-width: 768px) {
            h1, h2 {
              font-size: 24px;
            }
            table {
              font-size: 12px;
            }
          }

          @media (max-width: 480px) {
            h1, h2 {
              font-size: 20px;
              margin-bottom: 15px;
            }
            table {
              font-size: 10px;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Services;
