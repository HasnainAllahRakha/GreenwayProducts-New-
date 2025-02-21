import React from "react";
import pattern from "/User/About/AboutCard/pattern.png";

const AboutCard = () => {
  return (
    <div
      className="bg-grey text-white isolate_container space-y-6"
      style={{
        backgroundImage: `url(${pattern})`,
        backgroundRepeat: "repeat", // Make the background image repeat
        backgroundSize: "1500px 1500px", // Adjust width and height of the background image
      }}
    >
      <h2 className=" text-center heading font-black uppercase">Our Goals</h2>

      <p className="text-center content">
        Our goal is to foster a cleaner, healthier world for all. We accomplish
        this by
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-black text-center mb-3">
        <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 group space-y-6">
          <h3 className="subheading3 relative text-center">
            Ensuring Superior Quality
          </h3>

          <span className="absolute top-11   transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>
          <p className="content font-regular text-justify">
            Our unwavering commitment is to produce top-notch cleaning materials
            that consistently surpass the expectations of our customers.
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 hover:shadow-xl group space-y-6">
          <h3 className="subheading3 relative text-center">
            Placing Emphasis On Hygiene
          </h3>
          <span className="absolute top-11   transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>

          <p className="content font-regular text-justify">
            Our products are meticulosly crafted to adhere to the highest
            standards of hygiene, ensuring a safe and healthy environment.
          </p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 group space-y-6">
          <h3 className="subheading3 relative text-center">
            Pioneering For The Future
          </h3>
          <span className="absolute top-11   transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>

          <p className="content font-regular text-justify">
            We prioritize R&D to adopt new technologies and aim to be the
            leading provider of innovative and efficient cleaning solutions.
          </p>
        </div>
        <div className="bg-white block lg:hidden rounded-lg p-6 shadow-lg max-w-sm mx-auto transform transition duration-300 hover:scale-105 group space-y-6">
          <h3 className="subheading3 relative text-center">
            Commitment to Sustainability
          </h3>
          <span className="absolute top-11 transform -translate-x-1/2 w-1/2 border-b-[3px] border-[#58addc] transition-all duration-300 ease-in-out group-hover:w-full"></span>
          <p className="content font-regular text-justify">
            Our eco-friendly cleaning solutions are designed to minimize
            environmental impact while maintaining top-tier performance and
            efficiency.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutCard;
