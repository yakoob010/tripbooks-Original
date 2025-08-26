import React from 'react';
import './Footer.css'; // Import the CSS file for styling
import logo from '../../assets/logo.png'; // Import your logo image

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-section">
          <img src={logo} alt="TripBooks Logo" className="footer-logo" />
          <h3>About TripBooks</h3>
          <p>Unique Travel Photo Books, created to preserve your cherished memories for a lifetime.</p>
        </div>
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="#about-us">About Us</a></li>
            <li><a href="#Privacy policy">Privacy policy</a></li>
            <li><a href="#Terms and conditions">Terms and conditions</a></li>
            <li><a href="#Refund Policy">Refund Policy</a></li>
            <li><a href="#Shipping Policy">Shipping Policy</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: info@mytripbooks.com</p>
          <p>Phone: +94 70 2805 620<br></br>(WhatsApp available)</p>

        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2025 TripBooks. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
