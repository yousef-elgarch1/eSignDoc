import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/redal logo.png';

const Header = () => (
  <header style={{ 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: '10px 20px', 
    backgroundColor: 'transparent', // Transparent background
    position: 'fixed', // Fixed position for the header
    width: '100%', 
    top: 0, 
    zIndex: 2 // Ensure header is above other elements
  }}>
    <img src={logo} alt="Logo" style={{ height: '90px', marginLeft: '20px' }} />
    <div>
      <Link to="/source-code" style={{ 
        textDecoration: 'none', 
        color: '#C0C0C0', // Red color for the text
        fontFamily: 'Roboto, sans-serif', 
        fontWeight: '700', // Roboto-medium
        fontSize: '30px',
        marginRight: '70px'

      }}>
        Source Code
      </Link>
      <Link to="/login">
        <button style={{
          marginRight: '60px',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          backgroundColor: '#FF0000', // Red color
          color: '#C0C0C0',
          fontFamily: 'Roboto, sans-serif',
          fontWeight: '500', // Roboto-medium
          cursor: 'pointer',
          fontSize: '30px'
        }}>Login</button>
      </Link>
    </div>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap');
    </style>
  </header>
);

export default Header;

