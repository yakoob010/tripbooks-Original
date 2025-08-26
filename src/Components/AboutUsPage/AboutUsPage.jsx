import React from 'react';
import './AboutUsPage.css'; // Ensure this file contains the styling for the background image
import Navbar from '../Navbar/Navbar'; // Import Navbar

const AboutUsPage = ({ onCreateClick }) => {
  return (
    <div className="about-us-page">

      {/* About Us Content */}
      <div className="about-us-page-container">
        <h1>About Us</h1>
        <p>
          Welcome to Tripbooks, your ultimate partner in preserving the beautiful memories of your travels! 
          Based in the picturesque island of Sri Lanka, we are dedicated to enhancing the tourism experience 
          by creating stunning photo books that capture the essence of your journey. Our mission is to provide 
          tourists and travel operators with a unique way to solidify their adventures through high-quality, 
          customizable books that tell the story of your travels for generations to come.
        </p>
        <p>
          At Tripbooks, we understand that every trip is a tapestry of unforgettable moments, and it’s our 
          passion to help you weave those moments into a tangible keepsake. Whether you are exploring the 
          vibrant landscapes of Sri Lanka or venturing to distant shores, our photo books serve as a cherished 
          reminder of your travels, allowing you to relive the joy and excitement of your adventures.
        </p>
        <p>
          Join us in celebrating the spirit of tourism and the art of memory-keeping. With Tripbooks, you can 
          ensure that your travel experiences become lasting treasures. Let's embark on this journey together, 
          capturing your memories one page at a time!
        </p>
        <p>
          We offer three tailored options to suit your travel style:
        </p>
        <ul>
          <li><strong>Solo Book</strong>: Perfect for independent adventurers.</li>
          <li><strong>Couples Book</strong>: Designed for romantic getaways.</li>
          <li><strong>Family/Group Book</strong>: Crafted for families and friends exploring together.</li>
        </ul>
        <p>
          Each book is made with care, ensuring your cherished moments are beautifully presented. As a 
          growing startup, we appreciate your support in helping us continue our passion for preserving 
          memories. Join us on this exciting journey and let’s celebrate the beauty of travel together!
        </p>
      </div>
    </div>
  );
};

export default AboutUsPage;
