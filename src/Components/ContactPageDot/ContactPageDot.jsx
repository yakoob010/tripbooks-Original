import React from 'react';
import Navbar from '../Navbar/Navbar'; // Import Navbar component
import './ContactPageDot.css';
import backgroundImage from '../../assets/image1.jpg'; // Adjust path if needed

const ContactPageDot = () => {
  return (
    <div 
      className="contact-page-dot" 
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <Navbar /> {/* Add Navbar at the top */}

      <div className="contact-content">
        <h2>Contact Us</h2>
        <p className="intro-text">
          We would love to hear from you! If you have any questions, suggestions, or just want to say hello,
          feel free to reach out to us.
        </p>

        <div className="contact-sections">
          {/* Contact details section */}
          <div className="contact-details">
            <h3>Our Contact Information</h3>
            <p>Email: info@mytripbooks.com</p>
            <p>Phone:  +94 70 280 5620 <br></br>
            (WhatsApp available)</p>
            <p>Location: Colombo, SriLanka.</p>
          </div>

          {/* Contact form section */}
          <div className="contact-form">
            <h3>Send Us a Message</h3>
            <form>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <textarea placeholder="Your Message" rows="5" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPageDot;
