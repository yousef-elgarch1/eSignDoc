import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import arrowIcon from '../assets/right.png'; // Path to your arrow icon
import formImage from '../assets/upload.jpeg'; // Path to your form image
import backgroundImage from '../assets/m.jpeg'; // Path to your background image



const UploadDocumentsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { subject, message, senderName, senderEmail, recipients } = location.state || {};
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleNext = () => {
    navigate('/overview', { state: { subject, message, senderName, senderEmail, recipients, file } });
  };

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
      margin: -10 // Ensure no default margin is causing overflow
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
        left: -10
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
        padding: '80px',
        borderRadius: '50px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        zIndex: 1,
        position: 'relative',
        width: '100%', // Adjusted to take full width
        maxWidth: '1100px', // Ensure form doesn't exceed this width
        maxHeight: '100vh', // Ensure height does not exceed viewport
        boxSizing: 'border-box' // Ensure padding is included in width and height calculations
      }}>
        <img
          src={formImage}
          alt="Form"
          style={{
            width: '100%', // Adjust image width to fit within container
            maxWidth: '500px', // Ensure the image width doesn't exceed this value
            height: 'auto',
            marginRight: '20px',
            borderRadius: '10px'
          }}
        />
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h2 style={{ color: '#FF0000', fontSize:'40PX' }}>Upload Documents</h2>
          <input
            type="file"
            onChange={handleFileChange}
            style={{
              display: 'block',
              margin: '20px auto',
              padding: '30px',
              borderRadius: '50px',
              border: '1px solid #FF0000'
            }}
          />
          {file && (
            <div style={{ marginBottom: '20px' }}>
              <h3>Uploaded File Preview:</h3>
              <p>{file.name}</p>
              <img
                src={URL.createObjectURL(file)}
                alt="File Preview"
                style={{ maxWidth: '100%', height: 'auto', borderRadius: '10px' }}
              />
            </div>
          )}
          <button
            type="button"
            onClick={handleNext}
            style={{
              backgroundColor: '#FF0000',
              color: 'white',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '50px',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              fontSize: '20px',
              marginTop: '90px',
              marginLeft:'300PX'
            }}
          >
            Next
            <img
              src={arrowIcon}
              alt="Next"
              style={{ width: '20px', height: '20px', marginLeft: '10px' }}
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadDocumentsPage;
