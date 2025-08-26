import React, { useEffect, useState } from 'react';
import './Background.css';

import image1 from '../../assets/image1.jpg';
import image2 from '../../assets/image2.jpg';
import image3 from '../../assets/image3.jpg';
import image4 from '../../assets/image4.jpg';
import image5 from '../../assets/image5.jpg';

const Background = () => {
    const [heroCount, setHeroCount] = useState(0); // Local state to track the current background index

    // Array of images for easy management
    const images = [image1, image2, image3, image4, image5];

    // Update heroCount every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setHeroCount((prevCount) => (prevCount + 1) % images.length);
        }, 10000); // Change every 10 seconds

        return () => clearInterval(interval); // Cleanup the interval
    }, [images.length]);

    return (
        <img
            src={images[heroCount]}
            className="background fade-in"
            alt={`Background ${heroCount + 1}`}
        />
    );
};

export default Background;
