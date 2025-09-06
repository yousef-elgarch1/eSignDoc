import React, { useState} from 'react';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import arrowIcon from '../assets/right.png'; // Path to your arrow icon
import formImage from '../assets/recip.jpeg'; // Path to your image
import backgroundImage from '../assets/83d96177-7f0d-4990-9400-2939b3daed9e.jpeg'; // Path to your background image

import addIcon from '../assets/R.png'; // Path to your add icon
import deleteIcon from '../assets/rem.png'; // Path to your delete icon


const RecipientsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { subject, message, senderName, senderEmail } = location.state || {};
  const [recipients, setRecipients] = useState([{ name: '', email: '', role: '', order: '' }]);

  const handleAddRecipient = () => {
    setRecipients([...recipients, { name: '', email: '', role: '', order: '' }]);
  };

  const handleDeleteRecipient = (index) => {
    setRecipients(recipients.filter((_, i) => i !== index));
  };

  const handleNext = async () => {
    try {
      await axios.post('/api/save-recipients', { recipients });
      navigate('/upload-documents', { state: { subject, message, senderName, senderEmail, recipients } });
    } catch (error) {
      console.error('Error saving recipients data', error);
      navigate('/upload-documents', { state: { subject, message, senderName, senderEmail, recipients } });
    }
  };

  return (
    <div style={{
      position: 'relative',
      height: '100vh',
      width: '100vw',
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

      {/* Form and image container */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: '50px',
        borderRadius: '10px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        zIndex: 1,
        position: 'relative',
        width: '950px', // Adjust width here
        maxWidth: '90vw', // Responsive width
        height: 'auto', // Adjust height based on content
        maxHeight: '90vh', // Ensure height does not exceed viewport
        overflow: 'hidden', // Hide overflow
        boxSizing: 'border-box' // Ensure padding is included in width and height calculations
      }}>
        <img
          src={formImage}
          alt="Form"
          style={{
            width: '400px', // Adjust image width here
            height: 'auto',
            marginRight: '20px',
            borderRadius: '10px'
          }}
        />
        <div style={{ textAlign: 'center', flex: 1 }}>
          <h2 style={{ color: '#FF0000', fontSize:'50PX' }}>Recipients</h2>
          <form>
            {recipients.map((recipient, index) => (
              <div key={index} style={{ marginBottom: '20px', position: 'relative' }}>
                <input
                  type="text"
                  placeholder="Name"
                  value={recipient.name}
                  onChange={(e) => {
                    const newRecipients = [...recipients];
                    newRecipients[index].name = e.target.value;
                    setRecipients(newRecipients);
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '50px',
                    border: '1px solid #FF0000',
                    color: '#FF0000',
                    marginBottom: '20px'
                  }}
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={recipient.email}
                  onChange={(e) => {
                    const newRecipients = [...recipients];
                    newRecipients[index].email = e.target.value;
                    setRecipients(newRecipients);
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '50px',
                    border: '1px solid #FF0000',
                    color: '#d32f2f',
                    marginBottom: '20px'
                  }}
                />
                <input
                  type="text"
                  placeholder="Role"
                  value={recipient.role}
                  onChange={(e) => {
                    const newRecipients = [...recipients];
                    newRecipients[index].role = e.target.value;
                    setRecipients(newRecipients);
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '50px',
                    border: '1px solid #FF0000',
                    color: '#FF0000',
                    marginBottom: '20px'
                  }}
                />
                <input
                  type="number"
                  placeholder="Order"
                  value={recipient.order}
                  onChange={(e) => {
                    const newRecipients = [...recipients];
                    newRecipients[index].order = e.target.value;
                    setRecipients(newRecipients);
                  }}
                  required
                  style={{
                    width: '50%',
                    marginRight:'190px',
                    padding: '10px',
                    borderRadius: '50px',
                    border: '1px solid #FF0000',
                    color: '#FF0000',
                    marginBottom: '20px'
                  }}
                />
                {/* Delete icon */}
                {recipients.length > 1 && (
                  <img
                    src={deleteIcon}
                    alt="Delete"
                    onClick={() => handleDeleteRecipient(index)}
                    style={{
                      position: 'absolute',
                      top: '0',
                      right: '0',
                      width: '30px',
                      height: '30px',
                      cursor: 'pointer',
                      marginBottom:'90px'
                    }}
                  />
                )}
              </div>
            ))}
            <div style={{ marginBottom: '20px' }}>
              <img
                src={addIcon}
                alt="Add"
                onClick={handleAddRecipient}
                style={{
                  width: '50px',
                  height: '50px',
                  cursor: 'pointer',
                  marginLeft: '370px'
                }}
              />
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
                  fontSize: '25px',
                  marginRight:'100px'
                }}
              >
                Next
                <img
                  src={arrowIcon}
                  alt="Next"
                  style={{ width: '40px', height: '40px', marginLeft: '50px' }}
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecipientsPage;
