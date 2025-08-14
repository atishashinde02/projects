import React, { useEffect } from 'react';

const Footer = () => {
  useEffect(() => {
    console.log('Footer component mounted');
  }, []);

  return (
    <footer style={{ 
      backgroundColor: '#222', 
      color: '#ccc', 
      padding: '8px', 
      textAlign: 'center',
      fontSize: '14px',
      position: 'fixed',
      bottom: 0,
      width: '100%'
    }}>
      <p>© 2025 Movie Explorer. Your guide to the world of cinema.</p>
    </footer>
  );
};

export default Footer;
