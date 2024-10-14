import React from "react";
import machine from "../../assets/machine.png";

const About = () => {
  return (
    <div
      className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${machine})` }}
    >
      <div className="absolute inset-0 bg-[rgba(88,173,220,0.72)]"></div>

      <h1 className="relative z-10 text-white text-5xl font-bold">ABOUT US</h1>

      <div className="absolute bottom-0 left-0 h-10 md:ml-[100px] xs:ml-[50px] overflow-hidden">
        <div className="bg-white text-gray-600 px-4 py-2 rounded-md text-[20px]">
          Home/About Us
        </div>
      </div>
    </div>
  );
};

export default About;
