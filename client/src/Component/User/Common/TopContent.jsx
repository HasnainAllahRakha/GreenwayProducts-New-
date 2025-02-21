import React from "react";
import { Link } from "react-router-dom";
const TopContent = ({ backgroundImage, headingText, breadcrumbText }) => {
  return (
    <div
      className="relative w-full h-56  lg:h-96 bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black/20"></div>

      <h1 className="relative z-10 text-white heading font-black uppercase">
        {headingText}
      </h1>

      {/* <div className="absolute bottom-0 left-0 h-10 md:ml-[100px] xs:ml-[50px] overflow-hidden">
        <div className="bg-white text-gray-600 px-4 py-2 rounded-md text-[20px]">
          <Link to="/" className="hover:text-primary content">
            Home
          </Link>
          {breadcrumbText && (
            <>
               {breadcrumbText == "/Products" && (
                <Link
                to="/products"
                className="text-primary hover:text-primary/80 content"
              >
                {breadcrumbText}
              </Link>
              )}
              {breadcrumbText !== "/Products" && (
                <span className="text-primary content">{breadcrumbText}</span>
              )}
            </>
          )}
        </div>
      </div> */}
    </div>
  );
};

export default TopContent;
