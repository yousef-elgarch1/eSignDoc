import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import backgroundImage from '../assets/ce3b056c-7f41-4fa7-a34e-7fd9283cb673.jpeg'; // Ensure the path to your image is correct
import formImage from '../assets/15 Benefits of Being Organized.jpeg'; // Replace with the path to your image

const LoginPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('user', JSON.stringify({ name, email })); // Store user data in localStorage
    navigate('/dashboard');
  };

  useEffect(() => {
    // Prevent scrolling by setting overflow hidden on the body
    document.body.style.overflow = 'hidden';
    // Clean up function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <div style={{ 
      position: 'relative', 
      height: '100vh', 
      width: '100vw', // Ensure full viewport width
      overflow: 'hidden', // Prevent scroll
      margin: 0, 
      padding: 0, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
    }}>
      <div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover', // Ensure the background image covers the entire container
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat', // Prevent repeating of the image
          height: '100%',
          width: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: -1,
          filter: 'blur(6px)', // Apply blur to the background
        }}
      />
      <div
        style={{
          display: 'flex',
          backgroundColor: 'rgba(255, 255, 255, 0.9)', // Transparent background for the form container
          padding: '40px',
          borderRadius: '10px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
          maxWidth: '900px', // Increased width
          width: '90vw', // Responsive width
          height: 'auto',
          position: 'relative',
          zIndex: 1,
          boxSizing: 'border-box',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden', // Prevent internal scroll
        }}
      >
        <div
          style={{
            flex: '1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingRight: '50px', // Space between image and form
          }}
        >
          <img src={formImage} alt="Form" style={{ 
            maxWidth: '120%', 
            height: 'auto', 
            borderRadius: '10px',
            objectFit: 'cover' // Ensure image covers its box without distortion
          }} />
        </div>
        <div
          style={{
            flex: '1',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <h2 style={{ 
            fontFamily: '"Roboto", sans-serif',
            color: '#FF0000', // Red color for the title
            margin: '0 0 20px 0',
            fontSize: '2.5rem', // Larger title
          }}>Please Login !</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '100%', maxWidth: '400px' }}>
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px',
                  marginBottom: '10px',
                  borderRadius: '5px',
                  border: '1px solid #CCC',
                  fontSize: '1.3rem', // Larger font size
                }}
              />
            </div>
            <div style={{ width: '100%', maxWidth: '400px' }}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px',
                  marginBottom: '10px',
                  borderRadius: '5px',
                  border: '1px solid #CCC',
                  fontSize: '1.3rem', // Larger font size
                }}
              />
            </div>
            <div style={{ width: '100%', maxWidth: '400px' }}>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '15px',
                  marginBottom: '20px',
                  borderRadius: '5px',
                  border: '1px solid #CCC',
                  fontSize: '1.3rem', // Larger font size
                }}
              />
            </div>
            <button 
              type="submit" 
              style={{
                padding: '15px 25px',
                border: 'none',
                borderRadius: '5px',
                backgroundColor: '#FF0000', // Red color
                color: '#FFF',
                cursor: 'pointer',
                fontSize: '1.8rem', // Larger font size
              }}
            >
              Login
            </button>
          </form>
          <p style={{ marginTop: '20px' }}>
            <Link to="/forgot-password" style={{ color: '#FF0000', textDecoration: 'none', fontSize: '1.5rem' }}>Forgot my password?</Link>
            <span style={{ margin: '0 10px' }}>|</span>
            <Link to="/register" style={{ color: '#FF0000', textDecoration: 'none', fontSize: '1.5rem' }}>Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
