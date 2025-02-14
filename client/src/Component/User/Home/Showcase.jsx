import React from "react";
import ShowcasePng from "/User/Home/Showcase/Showcase.gif";
import { Link } from "react-router-dom";

const Showcase = () => {
  return (
    <div
      className="bg-white child_container"
      style={{
        background:
          "linear-gradient(-10deg, rgba(244, 245, 245, 1) 40%, transparent 0%)",
        mixBlendMode: "multiply",
      }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between w-full">
        {/* Product Image */}
        <div className="flex justify-center lg:w-1/2">
          <img
            src={ShowcasePng}
            alt="Greenway Cleaning Cart"
            className="w-full h-[500px] object-contain"
          />
        </div>

        {/* Product Description */}
        <div className="lg:w-1/2 ">
          <h2 className="heading font-black">EXPLORE</h2>
          <div className="space-y-10">
            <h1 className="heading font-black">
              GREENWAY
              <p className="text-black inline-block heading px-2 py-2">
                PRODUCTS
              </p>
            </h1>
            <p className="text-justify contentNoHeight leading-loose ">
              At Greenway Products, we offer a comprehensive selection of house
              cleaning items. Whether you need mops, bins, baskets, or
              specialized floor and washroom liquids, our products are designed
              to meet all your cleaning needs efficiently and effectively.
            </p>

            <div className=" w-full">
              <div className="flex w-5/12">
                {/* Set desired width here */}
                <Link to="/contactus" className="w-full">
                  <button className=" buttontext button-gradient w-full text-white button rounded-md  hover:reverse-button-gradient transition-all duration-300">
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
