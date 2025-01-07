import React from "react";
import ShowcasePng from "/User/Home/Showcase/Showcase.png";
import { Link } from "react-router-dom";

const Showcase = () => {
  return (
    <div className="bg-white isolate_container">
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        {/* Product Image */}
        <div className="flex justify-center w-1/2">
          <img
            src={ShowcasePng}
            alt="Greenway Cleaning Cart"
            className="w-full h-[500px] object-contain"
          />
        </div>

        {/* Product Description */}
        <div className="w-1/2">
          <h2 className="font-regular heading">EXPLORE</h2>
		  <div className="spaceItems">
          <h1 className="font-bold heading">
            GREENWAY
            <p className="bg-primary font-bold text-white inline-block heading px-2 py-2">
              PRODUCTS
            </p>
          </h1>
          <p className="text-justify font-regular leading-relaxed content ">
            At Greenway Products, we offer a comprehensive selection of house
            cleaning items. Whether you need mops, bins, baskets, or specialized
            floor and washroom liquids, our products are designed to meet all
            your cleaning needs efficiently and effectively.
          </p>

          <div className=" w-full">
            <div className="flex w-5/12">
              {/* Set desired width here */}
              <Link to="/contactus" className="w-full">
                <button className=" w-full bg-primary text-white button rounded-md hover:bg-sky-500 transition duration-300">
                  FREE QUOTE
                </button>
              </Link>
            </div>
          </div>
		  </div>
        </div>
      </div>
    </div>
  );
};

export default Showcase;
