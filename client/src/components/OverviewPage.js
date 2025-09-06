import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import arrowIcon from '../assets/right.png'; // Path to your arrow icon
import backgroundImage from '../assets/d.jpeg'; // Path to your background image
import formImage from '../assets/Free Vector _ Push notifications concept illustration.jpeg'; // Path to your form image

const OverviewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { subject = 'No subject provided', message = 'No message provided', senderName = 'No sender name provided', senderEmail = 'No sender email provided', recipients = [], file } = location.state || {};

  const handleSend = async () => {
    const formData = new FormData();
    formData.append('subject', subject);
    formData.append('message', message);
    formData.append('recipients', JSON.stringify(recipients));
    formData.append('file', file);

    try {
      await axios.post('http://localhost:5000/sendDocument', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      navigate('/congrats');
    } catch (error) {
      console.error('Error sending document:', error);
    }
  };

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      margin: 0 // Ensure no default margin is causing overflow
    }}>
      {/* Background container with blur */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(8px)',
        zIndex: -1,
        top: 0,
        left: 0
      }} />
      
      {/* Overlay for text readability */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent overlay
        zIndex: -1,
        top: 0,
        left: 0
      }} />

      {/* Form and details container */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '50px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        zIndex: 1,
        width: '100%', // Adjust to fit within viewport width
        maxWidth: '1500px',
        maxHeight:'2000px', // Ensure width does not exceed this value
        boxSizing: 'border-box' // Ensure padding is included in width calculation
      }}>
        <img
          src={formImage}
          alt="Form"
          style={{
            width: '500px', // Adjust image width here
            height: 'auto',
            marginRight: '20px',
            borderRadius: '10px'
          }}
        />
        <div style={{ textAlign: 'left', flex: 1 }}>
          <h2 style={{ color: '#FF0000', fontSize: '60px', marginLeft:'150px' }}>Overview</h2>
          <div style={{ marginBottom: '10px' }}>
            <p style={{ fontSize: '25px', color: '#FF0000' }}><strong>Subject:</strong> <span style={{ color: 'black' }}>{subject}</span></p>
            <p style={{ fontSize: '25px', color: '#FF0000' }}><strong>Message:</strong> <span style={{ color: 'black' }}>{message}</span></p>
            <p style={{ fontSize: '25px', color: '#FF0000' }}><strong>Sender Name:</strong> <span style={{ color: 'black' }}>{senderName}</span></p>
            <p style={{ fontSize: '25px', color: '#FF0000' }}><strong>Sender Email:</strong> <span style={{ color: 'black' }}>{senderEmail}</span></p>
          </div>
          <div>
            <h3 style={{ color: '#FF0000', fontSize: '25px' }}>Recipients:</h3>
            {recipients.length > 0 ? (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th style={{ borderBottom: '2px solid #FF0000', padding: '8px', textAlign: 'left', color: '#FF0000' }}>Name</th>
                    <th style={{ borderBottom: '2px solid #FF0000', padding: '8px', textAlign: 'left', color: '#FF0000' }}>Email</th>
                    <th style={{ borderBottom: '2px solid #FF0000', padding: '8px', textAlign: 'left', color: '#FF0000' }}>Role</th>
                    <th style={{ borderBottom: '2px solid #FF0000', padding: '8px', textAlign: 'left', color: '#FF0000' }}>Order</th>
                  </tr>
                </thead>
                <tbody>
                  {recipients.map((recipient, index) => (
                    <tr key={index}>
                      <td style={{ padding: '8px' }}>{recipient.name}</td>
                      <td style={{ padding: '8px' }}>{recipient.email}</td>
                      <td style={{ padding: '8px' }}>{recipient.role}</td>
                      <td style={{ padding: '8px' }}>{recipient.order}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No recipients</p>
            )}
          </div>
          <div>
            <h3 style={{ color: '#FF0000', fontSize: '25px' }}>Document:</h3>
            {file ? (
              <p style={{ fontSize: '18px', color: 'black' }}>{file.name}</p>
            ) : (
              <p style={{ fontSize: '18px', color: 'black' }}>No document uploaded</p>
            )}
          </div>
          <button
            type="button"
            onClick={handleSend}
            style={{
              marginTop: '20px',
              backgroundColor: '#FF0000',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '50px',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              fontSize: '30px',
              marginLeft:'700PX',
              marginBottom:'80PX'
            }}
          >
            Send
            <img
              src={arrowIcon}
              alt="Send"
              style={{ width: '30px', height: '30px', marginLeft: '10px' }}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
