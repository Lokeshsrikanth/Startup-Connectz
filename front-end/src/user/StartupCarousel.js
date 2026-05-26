import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./StartupCarousel.css"; // Import the styles

const StartupCarousel = ({ startups }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % startups.length);
    }, 3000); // Change slide every 3 seconds
    return () => clearInterval(interval);
  }, [startups]);

  return (
    <div className="carousel-container">
      <motion.div
        key={startups[currentIndex].id}
        className="carousel-card"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="carousel-title">{startups[currentIndex].name}</h3>
        <p className="carousel-description">{startups[currentIndex].description}</p>
      </motion.div>
    </div>
  );
};

export default StartupCarousel;
