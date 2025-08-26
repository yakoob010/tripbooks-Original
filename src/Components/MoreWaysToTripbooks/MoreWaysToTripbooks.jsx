import React, { useState } from 'react';
import './MoreWaysToTripbooks.css'; 
import solo from '../../assets/solo.jpg';
import family from '../../assets/family.jpg';
import couples from '../../assets/couples.png';

const MoreWaysToTripbooks = () => {
  const [popup, setPopup] = useState(null);

  const handlePopup = (book) => {
    setPopup(book);
  };

  const closePopup = () => {
    setPopup(null);
  };

  const bookDetails = {
    solo: {
      title: "Solo Book",
      description: "Perfect for solo travelers who want to document their personal adventures in style.",
      details: [
        "Ideal for your solo tour",
        "Scratch-Proof and Mark-Proof Gloss Cover",
        "Sized at 8 x 8 inches, with 44 pages",
        "Digitally printed on a 170GSM Matt Art Paper",
        "Designed by skillful designers in-house",
        "Curated entirely by hand, one by one",
        "Shipped within 3 - 5 weeks",
        "USD 125 (1 Printed Copy including Shipping)",
      ],
    },
    family: {
      title: "Family/Friends Book",
      description: "Preserve the memories of your family trips and create a lasting treasure for everyone.",
      details: [
        "Ideal for your travels with family and friends",
        "Scratch-Proof and Mark-Proof Gloss Cover",
        "Sized at 12 x 12 inches, with 80 pages",
        "Digitally printed on a 170GSM Matt Art Paper",
        "Designed by skillful designers in-house",
        "Curated entirely by hand, one by one",
        "Shipped within 3 - 5 weeks",
        "USD 225 (1 Printed Copy including Shipping)",
      ],
    },
    couples: {
      title: "Couples Book",
      description: "Capture the moments of love and togetherness with a special book designed for couples.",
      details: [
        "Ideal for your travels with your special one",
        "Scratch-Proof and Mark-Proof Gloss Cover",
        "Sized at 10 x 10 inches, with 80 pages",
        "Digitally printed on a 170GSM Matt Art Paper",
        "Designed by skillful designers in-house",
        "Curated entirely by hand, one by one",
        "Shipped within 3 - 5 weeks",
        "USD 170 (1 Printed Copy including Shipping)",
      ],
    },
  };

  return (
    <div className="more-ways-section">
      <h2>Find your ideal Travel Trip Book</h2>
      
      <div className="tripbook-slides">
        {Object.entries(bookDetails).map(([key, book]) => (
          <div className="tripbook-slide" key={key}>
            <div className="tripbook-image-container">
              <img src={key === 'solo' ? solo : key === 'family' ? family : couples} alt={book.title} className="tripbook-image" />
            </div>
            <h3>{book.title}</h3>
            <p>{book.description}</p>
            <button className="details-button" onClick={() => handlePopup(book)}>More Details</button>
          </div>
        ))}
      </div>
      
      {popup && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <h3>{popup.title}</h3>
            <ul>
              {popup.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
            <button className="close-popup" onClick={closePopup}>Close</button>
          </div>
        </div>
      )}

      <button className="order-button">Order Your Tripbook</button>
    </div>
  );
};

export default MoreWaysToTripbooks;
