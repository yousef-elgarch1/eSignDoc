import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import backgroundImage from '../assets/wall1.jpeg'; // Path to your background image
import sendIcon from '../assets/time.png'; // Path to your send icon
import statusIcon from '../assets/hhh.png'; // Path to your status icon

const DashboardPage = () => {
  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Guest' };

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
      overflow: 'hidden',
      margin: 0,
      padding: 0
    }}>
      <div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '100%',
          width: '100%',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: -1,
          filter: 'blur(5px)',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '50px', color: 'black' }}>
        <h1 className="roboto-bold" style={{ 
          fontSize: '3em', 
          marginTop: '170px',
          marginBottom: '120px', 
          color: 'black' 
        }}>
          Welcome, 
          <span className="roboto-bold" style={{ color: '#FF0000', fontSize: '2em' }}>
            {user.name}
          </span>
        </h1>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ 
            backgroundColor:  'rgba(128, 128, 128, 0.3)', 
            padding: '100px', 
            borderRadius: '100px', 
            width: '300px', 
            textAlign: 'center',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            fontFamily: 'Roboto, sans-serif',
          }}>
            <h2 className="roboto-medium" style={{ marginBottom: '30px', marginTop:'0px',fontSize:'40px' }}>Send Email</h2>
            <img src={sendIcon} alt="Send Email" style={{ width: '250px', height: '250px', marginBottom: '10px' }} />
            <p className="roboto-regular" style={{ marginBottom: '20px', fontSize:'20px' }}>Send your documents to be signed electronically via DocuSign.</p>
            <Link to="/send-email">
              <button style={{
                padding: '15px 50px',
                border: 'none',
                borderRadius: '50px',
                backgroundColor: '#FF0000', // Red color
                color: '#FFF',
                cursor: 'pointer',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: '500',
                fontSize: '20px',
                transition: 'background-color 0.3s ease',
              }}>
                Send your email
              </button>
            </Link>
          </div>
          <div style={{ 
            backgroundColor: 'rgba(128, 128, 128, 0.3)', 
            padding: '100px', 
            borderRadius: '100px', 
            width: '300px', 
            textAlign: 'center',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            fontFamily: 'Roboto, sans-serif',
            marginLeft:'150px'
          }}>
            <h2 className="roboto-medium" style={{ marginBottom: '30px', marginTop:'0px',fontSize:'40px'}}>Check Status</h2>
            <img src={statusIcon} alt="Check Status" style={{ width: '250px', height: '250px', marginBottom: '10px' }} />
            <p className="roboto-regular" style={{ marginBottom: '20px' , fontSize:'20px'}}>Check the status of your sent documents.</p>
            <Link to="/check-status">
              <button style={{
                padding: '15px 50px',
                border: 'none',
                borderRadius: '50px',
                backgroundColor: '#FF0000', // Red color
                color: '#FFF',
                cursor: 'pointer',
                fontFamily: 'Roboto, sans-serif',
                fontWeight: '500',
                fontSize: '20px',
                transition: 'background-color 0.3s ease',
              }}>
                Check status
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;