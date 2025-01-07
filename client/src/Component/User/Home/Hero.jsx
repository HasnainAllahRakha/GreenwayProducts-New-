import React, { useState, useEffect } from "react";
import Hero1 from "/User/Home/Hero/Hero1.jpg";
import Hero2 from "/User/Common/Hero2.png";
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
          <p className="bg-primary text-white px-2 mt-3 py-2 inline-block">
            PRODUCTS
          </p>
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
          <p className="bg-primary text-white px-2 mt-3 py-2 inline-block">
            GALLERY
          </p>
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
      className=" bg-cover flex items-center isolate_container justify-between"
    >
      <div className="mx-auto flex flex-col lg:flex-row items-center justify-between container_difference">
        {/* Left side content */}
        <div className="lg:w-1/2 text-center lg:text-left spaceItems">
          <h1
            className={`heading font-medium uppercase  text-text leading-tight transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {heading}
          </h1>
          <p
            className={`text-text font-regular text-justify normal-case content transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {description}
          </p>
          {/* Button always visible */}
          <div className=" w-full">
            <div className="flex w-5/12">
              {/* Set desired width here */}
              <Link to="/contactus" className="w-full" > 
                <button className=" w-full bg-primary text-white button rounded-md hover:bg-sky-500 transition duration-300">
                  FREE QUOTE
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right side image */}
        <div className="lg:w-1/2 overflow-hidden rounded-lg shadow-lg flex justify-center">
          <img
            src={image}
            alt="Cleaning Products"
            className={`w-full h-[500px] object-cover transition-opacity duration-500 ease-in-out ${
              isContentVisible ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
