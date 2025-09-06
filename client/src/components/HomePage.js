import React from 'react';
import Header from './Header';
import backgroundImage from '../assets/future.jpeg'; // Ensure the path is correct

const HomePage = () => (
  <div style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}>
    <style>
      {`
        @import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,300;0,400;0,500;0,700;0,900;1,100;1,300;1,400;1,500;1,700;1,900&display=swap');
        
        body {
          margin: 0;
          overflow: hidden; /* Prevents scrolling */
        }
        
        .roboto-thin {
          font-family: "Roboto", sans-serif;
          font-weight: 100;
          font-style: normal;
        }

        .roboto-light {
          font-family: "Roboto", sans-serif;
          font-weight: 300;
          font-style: normal;
        }

        .roboto-regular {
          font-family: "Roboto", sans-serif;
          font-weight: 400;
          font-style: normal;
        }

        .roboto-medium {
          font-family: "Roboto", sans-serif;
          font-weight: 500;
          font-style: normal;
        }

        .roboto-bold {
          font-family: "Roboto", sans-serif;
          font-weight: 700;
          font-style: normal;
        }

        .roboto-black {
          font-family: "Roboto", sans-serif;
          font-weight: 900;
          font-style: normal;
        }

        .roboto-thin-italic {
          font-family: "Roboto", sans-serif;
          font-weight: 100;
          font-style: italic;
        }

        .roboto-light-italic {
          font-family: "Roboto", sans-serif;
          font-weight: 300;
          font-style: italic;
        }

        .roboto-regular-italic {
          font-family: "Roboto", sans-serif;
          font-weight: 400;
          font-style: italic;
        }

        .roboto-medium-italic {
          font-family: "Roboto", sans-serif;
          font-weight: 500;
          font-style: italic;
        }

        .roboto-bold-italic {
          font-family: "Roboto", sans-serif;
          font-weight: 700;
          font-style: italic;
        }

        .roboto-black-italic {
          font-family: "Roboto", sans-serif;
          font-weight: 900;
          font-style: italic;
        }
      `}
    </style>
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '100%',
        width: '100%',
        position: 'absolute',
        top: 0,
        bottom:100,
        left: 0,
        zIndex: 0,
      }}
    />
    {/* Black transparent overlay */}
    <div
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Black overlay with transparency
        height: '100%',
        width: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 0,
      }}
    />
    <Header />
    <div style={{ position: 'relative', zIndex: 1, color: 'white', textAlign: 'center', paddingTop: '20vh' }}>
      <h1 className="roboto-bold" style={{ fontSize: '7em' }}>Welcome to eREDAL signature website</h1>
      <p className="roboto-light" style={{ fontSize: '3em' }}>Send documents to be signed electronically via DocuSign.</p>
    </div>
  </div>
);

export default HomePage;
