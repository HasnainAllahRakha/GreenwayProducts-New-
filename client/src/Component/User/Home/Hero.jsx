import React, { useState, useEffect } from "react";
import Hero1 from "/User/Home/Hero/Hero1.png";
import Hero2 from "/User/Home/Hero/Hero2.png";
import { Link } from "react-router-dom";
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
        "Streamline your cleaning routine with our orgnizational products. From bins to baskets, greenway products helps you keep your cleaning yools in order.",
      buttonText: "FREE QUOTE",
    },
    {
      image: Hero2,
      heading: (
        <>
          OUR EXHIBITION HIGHLIGHTS TO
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
      style={{ backgroundImage: `url("/User/Home/Hero/Background.svg")` }}
      className=" bg-cover flex items-center justify-center px-2 py-6 mt-1"
    >
      <div className="mx-auto px-12 flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-10 lg:space-x-10 pb-10">
        {/* Left side content */}
        <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
          <h1
            className={`text-4xl md:text-5xl font-medium uppercase  text-text leading-tight transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {heading}
          </h1>
          <p
            className={`text-text font-regular text-justify normal-case sm:text-[20px] transition-opacity duration-500 ease-in-out ${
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
