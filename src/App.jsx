import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import AboutUs from "./Components/AboutUs/AboutUs";
import MoreWaysToTripbooks from "./Components/MoreWaysToTripbooks/MoreWaysToTripbooks";
import CreateWithTripbooks from "./Components/CreateWithTripbooks/CreateWithTripbooks";
import Testimonials from "./Components/Testimonials/Testimonials";
import ContactUs from "./Components/ContactUs/ContactUs";
import Footer from "./Components/Footer/Footer";
import CreateModal from "./Components/CreateModal/CreateModal";
import CreatePage from "./Components/CreatePage/CreatePage";
import ContactPageDot from "./Components/ContactPageDot/ContactPageDot";
import AboutUsPage from "./Components/AboutUsPage/AboutUsPage";

const App = () => {
  const [heroCount, setHeroCount] = useState(2);
  const [playStatus, setPlayStatus] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Data for hero section slides
  const heroData = [
    { text1: "Your Travel", text2: "Photo Book" },
    { text1: "A Lifetime", text2: "of Memories" },
    { text1: "Travel Photo Books", text2: "with love" },
  ];

  // Function to toggle modal visibility
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Handle form submission from the modal
  const handleModalSubmit = (userId, password) => {
    closeModal();
    navigate("/create");
  };

  // Automatically change hero slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((count) => (count === 2 ? 0 : count + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {/* Render Navbar on all pages */}
      <Navbar onCreateClick={openModal} />

      <CreateModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleModalSubmit}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Background playStatus={playStatus} heroCount={heroCount} />
              <Hero
                setPlayStatus={setPlayStatus}
                heroData={heroData[heroCount]}
                heroCount={heroCount}
                setHeroCount={setHeroCount}
                playStatus={playStatus}
              />
              <AboutUs />
              <MoreWaysToTripbooks />
              <CreateWithTripbooks />
              <Testimonials />
              <div
                style={{
                  margin: "80px 0",
                  borderTop: "2px solid rgba(255, 255, 255, 0.2)",
                }}
              />
              <ContactUs />
            </>
          }
        />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/contact" element={<ContactPageDot />} />
        <Route path="/about" element={<AboutUsPage onCreateClick={openModal} />} /> {/* Pass onCreateClick */}
      </Routes>

      <Footer />
    </>
  );
};

const WrappedApp = () => {
  return (
    <Router>
      <App />
    </Router>
  );
};

export default WrappedApp;
