// src/components/AboutUs.jsx
import './AboutUs.css';
import logo from '../../assets/logo.png'; // Adjust the path to your logo
import { FaHeart, FaCamera, FaGlobe } from 'react-icons/fa'; // Icons from react-icons

const AboutUs = () => {
  return (
    <div className="about-us-container">
      {/* About Us Section */}
      <div className="about-us-section">
        <h2>About Us</h2>
        <p>
          Welcome to TripBooks, your ultimate partner in preserving the beautiful memories of your travels, anywhere in the world!!
        </p>
        <p>
          Based in the picturesque island of Sri Lanka, Our fully-customised and individually personalized coffee-table photo books 
          are the perfect memory-saver, when you want to relieve your favourite travel moments, and to share your stories with your world 
          for generations to come.
          You can create beautiful photo books, with just a few taps, and get it delivered right at your doorstep.
        </p>
      </div>

      {/* Why You'll Love Us Section */}
      <div className="why-love-us-section">
        <img src={logo} alt="Logo" className="about-us-logo" /> {/* Centered logo */}
        <h2>Why We Are The Best</h2>

        <div className="about-us-features">
          <div className="feature-item">
            <FaHeart className="feature-icon" />
            <h3>Preserving a lifetime</h3>
            <p>Creating your own travel photo book that will preserve your memories to cherish for a lifetime, and generations more to come</p>
          </div>

          <div className="feature-item">
            <FaCamera className="feature-icon" />
            <h3>Capture Every Moment</h3>
            <p>Your memories deserve to be captured in style with our personalized albums.</p>
          </div>

          <div className="feature-item">
            <FaGlobe className="feature-icon" />
            <h3>Worldwide Delivery</h3>
            <p>We deliver your printed memories anywhere across the globe, making them easily accessible.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
