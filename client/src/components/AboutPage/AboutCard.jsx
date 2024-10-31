import React from "react";
import pattern from "../../assets/pattern.png";

const AboutCard = () => {
  return (
    <div
      className="bg-grey text-white p-8"
      style={{
        backgroundImage: `url(${pattern})`,
        backgroundRepeat: "repeat", // Make the background image repeat
        backgroundSize: "1500px 1500px", // Adjust width and height of the background image
      }}
    >
      <h2 className="text-3xl font-bold text-center mb-8 md:text-[46px] md:font-medium">
        Our Goals
      </h2>

      <p className="text-lg text-center mb-8 md:text-[20px] md:font-medium">
        Our Goal Is To Foster A Cleaner, Healthier World For All. We Accomplish
        This By
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-black text-center mb-3">
        <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 group">
          <h3 className="text-xl font-bold mb-4 relative text-center">
            Ensuring Superior Quality
            <span className="absolute mt-8 left-1/2 transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </h3>
          <p className="text-[20px]">
            Our unwavering commitment is to produce top-notch cleaning materials
            that consistently surpass the expectations of our customers.
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 hover:shadow-xl group">
          <h3 className="text-xl font-bold mb-4 relative text-center">
            Ensuring Superior Quality
            <span className="absolute mt-8 left-1/2 transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </h3>
          <p className="text-[20px]">
            Our unwavering commitment is to produce top-notch cleaning materials
            that consistently surpass the expectations of our customers.
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 group">
          <h3 className="text-xl font-bold mb-4 relative text-center">
            Pioneering For The Future
            <span className="absolute mt-8 left-1/2 transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>
          </h3>
          <p className="text-[20px]">
            We prioritize R&D to adopt new technologies and aim to be the
            leading provider of innovative and efficient cleaning solutions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutCard;
