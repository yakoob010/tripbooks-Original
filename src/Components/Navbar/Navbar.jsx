import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../../assets/logo.png";

const Navbar = ({ onCreateClick }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      // Only show navbar if user is at the top (less than 10px from top)
      setIsVisible(currentScrollPos < 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`navbar-container ${isVisible ? "visible" : "hidden"}`}>
      <div className="nav-logo">
        <Link to="/">
          <img src={logo} alt="TripBooks Logo" className="logo-image" />
        </Link>
      </div>
      <ul className="nav-menu">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About</Link>
        </li>
        <li className="nav-contact" onClick={onCreateClick}>
          Create
        </li>
        <li>
          <Link to="/contact" className="nav-item">Contact</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
