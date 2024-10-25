import React, { useState, useEffect } from "react";
import Hero1 from "../../assets/Hero1.png";
import Hero2 from "../../assets/Hero2.png";
import Background from "../../assets/Background.svg";
import { Link } from 'react-router-dom';
const Hero = () => {
  // Array of content data to switch between
  const contentData = [
    {
      image: Hero1,
      heading: (
        <>
          BUY TOP QUALITY
          <br />
          CLEANING
          <span className="bg-primary text-white px-1 mx-1 mt-2 inline-block">
            PRODUCTS
          </span>
        </>
      ),
      description:
        "Streamline Your Cleaning Routine With Our Organizational Products. From Bins To Baskets, Greenway Products Helps You Keep Your Cleaning Tools In Order.",
      buttonText: "FREE QUOTE",
    },
    {
      image: Hero2,
      heading: (
        <>
          Our Exhibition Highlights to
          <span className="bg-primary text-white px-2 mt-2 inline-block">
            GALLERY
          </span>
        </>
      ),
      description: `Check out highlights from our past exhibition, where 
we showcased our innovative cleaning products. Thank
you to all our visitors for your support!`,
      buttonText: "FREE QUOTE",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0); // Track the current content index
  const [isContentVisible, setIsContentVisible] = useState(true); // State to control content visibility

  const switchContent = () => {
    setIsContentVisible(false); // Fade out current content
    setTimeout(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === contentData.length - 1 ? 0 : prevIndex + 1
      );
      setIsContentVisible(true); // Fade in new content
    }, 500); // Match timeout duration with CSS transition duration
  };

  useEffect(() => {
    const interval = setInterval(switchContent, 7000); // Switch content every 7 seconds
    return () => clearInterval(interval); // Cleanup on unmount
  }, []); // Empty dependency array means this effect runs once on mount

  const { image, heading, description } = contentData[currentIndex]; // Get current content

  return (
    <div
      style={{ backgroundImage: `url(${Background})` }}
      className=" bg-cover min-h-[calc(100vh-64px)] flex items-center justify-center px-2 py-6 mt-1"
    >
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-8">
        {/* Left side content */}
        <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
          <h1
            className={`text-4xl md:text-5xl font-bold text-text leading-tight transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {heading}
          </h1>
          <p
            className={`text-text font-medium text-lg transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {description}
          </p>
          {/* Button always visible */}
          <div className="md:flex md:justify-center lg:justify-start">
            <Link to="/contactus">
              <button className="bg-primary text-white font-medium py-3 px-6 rounded-md hover:bg-sky-500 transition duration-300">
                FREE QUOTE
              </button>
            </Link>
          </div>
        </div>

        {/* Right side image */}
        <div className="lg:w-1/2 overflow-hidden rounded-lg shadow-lg flex justify-center">
          <img
            src={image}
            alt="Cleaning Products"
            className={`scale-110 w-full h-[500px] object-cover transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
