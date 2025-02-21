import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Hero1 from "/User/Home/Hero/Hero1.png";
import Hero2 from "/User/Home/Hero/Hero2.png";
import Hero3 from "/User/Home/Hero/Hero3.png";
import Hero4 from "/User/Home/Hero/Hero4.png"; 

const Hero = () => {
  const contentData = [
    {
      image: Hero1,
      navigator: "Alumminum Glass Cleaning Squeegee",
      heading: "Alumminum Glass Cleaning Squeegee",
      description:
        "Streamline your cleaning routine with our organizational products. From bins to baskets, Greenway products help you keep your cleaning tools in order.",
      buttonText: "FREE QUOTE",
    },
    {
      image: Hero2,
      navigator: "Caution Wet Floor Sign",
      heading: "Caution Wet Floor Sign",
      description:
        "Check out highlights from our past exhibition, where we showcased our innovative cleaning products. Thank you to all our visitors for your support!",
      buttonText: "FREE QUOTE",
    },
    {
      image: Hero3,
      navigator: "Mini Mop + Miscellaneous",
      heading: "Mini Mop + Miscellaneous",
      description:
        "Discover high-quality cleaning essentials designed for efficiency. Upgrade your cleaning tools today!",
      buttonText: "FREE QUOTE",
    },
    {
      image: Hero4,
      navigator: "Dust Mop",
      heading: "Dust Mop",
      description:
        "Our premium cleaning tools help you maintain hygiene and efficiency. Check out our latest products!",
      buttonText: "FREE QUOTE",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % contentData.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[300px] md:h-[450px] lg:h-[650px] overflow-hidden bg-cover bg-center flex items-center justify-center">
      <div className="relative w-full h-full">
        {contentData.map((item, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex flex-col ${
              index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <img
              src={item.image}
              alt="Hero Slide"
              className="w-full h-full object-cover shadow-lg transition-transform duration-700 ease-in-out delay-300"
            />
            <div className={`absolute transition-opacity duration-700 ease-in-out  transform flex w-full h-full flex-col justify-start bg-black bg-opacity-30 space-y-6 text-white p-10 ${
              index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-95 "
            }`}>        
              <h1 className="title font-bold capitalize w-full md:w-2/3 text-4xl transition-all duration-700 ease-in-out delay-300">
                {item.heading}
              </h1>
              <p className="content w-full md:w-2/5 text-lg transition-opacity duration-700 ease-in-out delay-300">
                {item.description}
              </p>
              {/* <Link to="/contactus">
                <button className="bg-primary text-white py-2 px-6 rounded w-64 button button-gradient buttontext hover:reverse-button-gradient transition-all duration-300">
                  {item.buttonText}
                </button>
              </Link> */}
            </div>
          </div>
        ))}

        <div className="hidden absolute bottom-0 left-1/2 transform -translate-x-1/2 md:flex space-x-0.5 w-full justify-between">
          {contentData.map((item, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-1/4 h-[80px] px-4 text-gray-800 transition-colors duration-300 font-semibold capitalize ${
                index === currentIndex ? "bg-gray-800 text-white scale-105" : "bg-white"
              }`}
            >
              {item.navigator}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
