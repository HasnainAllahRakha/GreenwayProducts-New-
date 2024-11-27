import React from "react";
import { Link } from "react-router-dom";
const TopContent = ({ backgroundImage, headingText, breadcrumbText }) => {
  return (
    <div
      className="relative w-full h-96 bg-cover bg-center flex items-center justify-center"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-[rgba(88,173,220,0.50)]"></div>

      <h1 className="relative z-10 text-white text-[48px] font-medium uppercase">
        {headingText}
      </h1>

      <div className="absolute bottom-0 left-0 h-10 md:ml-[100px] xs:ml-[50px] overflow-hidden">
        <div className="bg-white text-gray-600 px-4 py-2 rounded-md text-[20px]">
          <Link to="/" className="hover:text-primary">
            Home
          </Link>
          {breadcrumbText && (
            <>
              {/* <span>/</span> */}
              {breadcrumbText.includes("Products") ? (
                // Check if "Products" is part of breadcrumbText
                <>
                  <Link
                    to="/products"
                    className="text-primary hover:text-primary/80"
                  >
                    {breadcrumbText}
                  </Link>
                  {/* <span>/</span> */}
                  <span className="text-primary">{headingText}</span>
                </>
              ) : (
                <span className="text-primary">{breadcrumbText}</span>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopContent;
