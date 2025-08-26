import './ContactUs.css';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'; // Icons for contact methods
import { db } from '../../firebaseConfig'; // Adjust path to Firebase config
import { collection, addDoc } from 'firebase/firestore';
import { useState } from 'react';

const ContactUs = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Add data to the "messages" collection
      await addDoc(collection(db, 'messages'), {
        name,
        email,
        message,
        timestamp: new Date().toISOString(), // Add timestamp for sorting
      });

      setSuccess(true); // Show success message
      setName(''); // Reset form fields
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('Error saving message:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-us-page">
      <div className="contact-us-container">
        <h2>Contact Us</h2>
        <p>
          We would love to hear from you! If you have any questions, suggestions, or just want to say hello,
          feel free to reach out to us using the information below.
        </p>

        <div className="contact-methods">
          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <h3>Email Us</h3>
            <p>info@mytripbooks.com</p>
          </div>

          <div className="contact-item">
            <FaPhone className="contact-icon" />
            <h3>Call Us</h3>
            <p>+94 70 280 5620<br></br>
              (WhatsApp available)</p>
          </div>

          <div className="contact-item">
            <FaMapMarkerAlt className="contact-icon" />
            <h3>Our Location</h3>
            <p>Colombo, SriLanka.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Send Us a Message</h3>
          {success && <p className="success-message">Your message has been sent!</p>}
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
