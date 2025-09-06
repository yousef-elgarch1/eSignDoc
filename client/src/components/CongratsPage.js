import React from 'react';
import { Link } from 'react-router-dom';
import congratsImage from '../assets/Free Vector _ New message concept illustration.jpeg'; // Path to your congratulations image

const CongratsPage = () => (
  <div style={{
    position: 'relative',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
    margin: 0
  }}>

    {/* Overlay for text readability */}
    <div style={{
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.3)', // Semi-transparent overlay
      zIndex: -1,
      top: 0,
      left: 0
    }} />

    {/* Content container */}
    <div style={{
      display: 'flex',
      alignItems: 'center',
      backgroundColor: 'white',
      padding: '30px',
      borderRadius: '50px',
      boxShadow: '0 0 15px rgba(0,0,0,0.1)',
      zIndex: 1,
      maxWidth: '1500px',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      <img
        src={congratsImage}
        alt="Congratulations"
        style={{
          width: '800px', // Adjust image width as needed
          height: 'auto',
          marginRight: '20px',
          borderRadius: '10px',
        }}
      />
      <div style={{ textAlign: 'left' }}>
        <h2 style={{ color: '#FF0000', fontSize: '50px' }}>Congratulations!</h2>
        <p style={{ fontSize: '30px', color: 'black' }}>Your mail was successfully sent.</p>
        <Link to="/dashboard">
          <button style={{
            marginTop: '20px',
            backgroundColor: '#FF0000',
            color: 'white',
            border: 'none',
            padding: '15px 30px',
            borderRadius: '50px',
            cursor: 'pointer',
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)',
            transition: 'background-color 0.3s',
            marginLeft:'90px'
          }}>
            Go to Homepage
          </button>
        </Link>
      </div>
    </div>
  </div>
);

export default CongratsPage;
