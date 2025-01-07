import React from "react";
import { Link } from "react-router-dom";
import config from "../../../config/config.js";
import noimage from "../../assets/noimage.png";

import { HiArrowLongRight } from "react-icons/hi2";
const ProductModal = ({ isOpen, onClose, product }) => {
  if (!isOpen || !product) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-white shadow-xl w-full max-w-[90%] sm:max-w-[95%] md:max-w-4xl overflow-hidden rounded-lg">
        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="w-full md:w-1/2 p-4 sm:p-6 flex items-center justify-center">
            <img
              src={`${product.images[0]}`}
              alt={product.name}
              className="max-w-full h-auto object-contain max-h-[300px] md:max-h-[400px]"
              onError={(e) => {
                e.target.src = noimage;
              }}
            />
          </div>

          {/* Divider Line */}
          <div className="hidden md:block w-[1px] border-l border-black h-auto my-20"></div>

          {/* Content Section */}
          <div className="w-full md:w-1/2 p-4 sm:p-6 flex flex-col justify-center items-center md:items-start text-center md:text-left">
            <div className="mb-4">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">
                {product.name}
              </h2>
              {product.capacity && (
                <p className="text-sm sm:text-base font-regular text-text mb-2">
                  {product.capacity}
                </p>
              )}
              <p className="text-sm sm:text-base font-regular text-text mb-4">
                At Greenway Products, We Offer A Comprehensive Selection Of
                House Cleaning Items. Whether You Need Mops, Bins, Baskets, Or
                Specialized Cleaning Tools, We Have You Covered.
              </p>
            </div>

            <div className="mt-2 flex flex-col justify-start items-center md:items-start w-full">
              {/* <button className="bg-primary font-regular text-white py-2 px-2 rounded hover:bg-blue-600 transition duration-300 w-[200px] h-[35px] mb-3 text-sm sm:text-base flex items-center justify-center">
                GET QUOTE
              </button> */}

              <Link to={`/product/${product._id}`} onClick={onClose}>
                <button className="text-primary font-regular font-semibold px-2 hover:underline text-sm sm:text-base flex items-center">
                  View Full Details
                  <HiArrowLongRight className="ml-1" />
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-500 hover:text-gray-700"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProductModal;
