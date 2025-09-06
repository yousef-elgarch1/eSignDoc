import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import arrowIcon from '../assets/right.png'; // Path to your arrow icon
import formImage from '../assets/Reminder Email (with Examples).jpeg'; // Path to your image
import backgroundImage from '../assets/d.jpeg'; // Path to your background image

const SendEmailPage = () => {
  const navigate = useNavigate();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleNext = async () => {
    const user = JSON.parse(localStorage.getItem('user')); // Retrieve user data from localStorage
    const { name: senderName, email: senderEmail } = user;

    try {
      await axios.post('/api/save-email', { subject, message });
      navigate('/recipients', { state: { subject, message, senderName, senderEmail } });
    } catch (error) {
      console.error('Error saving email data', error);
      navigate('/recipients', { state: { subject, message, senderName, senderEmail } });
    }
  };

  useEffect(() => {
    // Disable scrolling when component is mounted
    document.body.style.overflow = 'hidden';
    
    // Cleanup on component unmount
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      margin: 0,
      padding: 0
    }}>
      {/* Background container with blur */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'blur(3px)',
        zIndex: -6,
        top: 10,
        left: 20,
        right:5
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

      {/* Form and image container */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: '100px',
        borderRadius: '100px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        zIndex: 1,
        position: 'relative',
        maxWidth: '1000px',
        width: '90%',
        boxSizing: 'border-box'
      }}>
        <img
          src={formImage}
          alt="Form"
          style={{
            width: '300px',
            height: 'auto',
            marginRight: '50px',
            marginLeft:'-10px',
            borderRadius: '10px'
          }}
        />
        <div style={{ textAlign: 'center', marginLeft:'100px' }}>
          <h2 style={{ color: '#FF0000', fontSize: '3em' }}>Send Email</h2>
          <form>
            <div style={{ marginBottom: '20px' }}>
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '20px',
                  borderRadius: '50px',
                  border: '1px solid #FF0000',
                  color: '#FF0000',
                  marginBottom: '10px',
                  fontSize: '20px',
                  marginLeft:'20px'
                }}
              />
            </div>
            <div style={{ marginBottom: '20px' }}>
              <textarea
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '20px',
                  borderRadius: '50px',
                  border: '1px solid #FF0000',
                  color: '#FF0000',
                  height: '100px',
                  fontSize: '20px',
                  marginLeft:'20px'
            
                }}
              />
            </div>
            <button
              type="button"
              onClick={handleNext}
              style={{
                backgroundColor: '#FF0000',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '50px',
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                fontSize: '20px',
                fontFamily: 'Roboto, sans-serif',
                marginLeft:'150px'
              }}
            >
              Next
              <img
                src={arrowIcon}
                alt="Next"
                style={{ width: '20px', height: '20px', marginLeft: '10px' }}
              />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SendEmailPage;
