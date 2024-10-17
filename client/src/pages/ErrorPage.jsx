import React from "react";
import wireBroken from "../assets/wireBroken.svg";
import socket from "../assets/socket.svg";
import logo from "../assets/logo.png";
import { useNavigate, Link } from "react-router-dom";
const ErrorPage = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-white relative">
      {/* Logo Section */}
      <div className="absolute top-4 left-4">
        <img src={logo} alt="Company Logo" className="w-[150px] h-auto" />
      </div>

      {/* 404 Error Text */}
      <div className="flex flex-col items-center justify-center mb-4 sm:mt-0 mt-10">
        <p className="text-[113px] md:text-[226px] font-bold text-stroke-3 text-white">
          404
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="flex items-center w-full">
        <div className="h-[7px] md:h-[11px] bg-primary flex-grow w-1/12"></div>
        <div className="flex-grow-0 px-2">
          <img
            src={wireBroken}
            className="w-[95px] h-[54px]"
            alt="Wire Broken"
          />
        </div>
        <div className="flex-grow flex items-center">
          <div className="h-[7px] md:h-[11px] bg-primary w-1/2"></div>
          <img
            src={socket}
            alt="Socket"
            className="w-[55px] h-[39px] md:w-[113px] md:h-[79px]"
          />
        </div>
      </div>

      {/* Page Not Found Message */}
      <div className="text-center mt-8">
        <h1 className="text-[32px] font-bold text-gray-800">PAGE NOT FOUND</h1>
        <p className="text-[16px] text-gray-600 mt-2">
          Sorry, The Page You're Looking For Does Not Exist Or Has Been Moved.
          <br />
          Please Go Back To The Home Page.
        </p>
      </div>

      {/* Back to Home Button */}
      <div className="mt-8 items-center mb-3">
        <button className="px-6 py-3 bg-primary text-white font-semibold rounded-lg">
          <Link to="/" onClick={() => handleClick("/")}>
            BACK TO HOME
          </Link>
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;
