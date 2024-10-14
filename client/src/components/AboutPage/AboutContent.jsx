import React from 'react';
import factory1 from "../../assets/factory1.png";
import factory2 from "../../assets/factory2.png";

const AboutContent = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Who We Are Section */}
      <div className="flex flex-col md:flex-row items-center mb-16 gap-8">
        <div className="md:w-1/2">
          <img src={factory1} alt="Factory interior" className="w-full" />
        </div>
        <div className="md:w-1/2 flex flex-col justify-center h-full"> {/* Set height to full */}
          <h2 className="text-4xl font-bold mb-4 text-center md:text-left font-bold md:text-[46px]"> {/* Center text on small screens */}
            WHO WE <span className="bg-sky-400 text-white px-2">ARE</span>
          </h2>
          <p className="text-gray-700 leading-relaxed text-center md:text-left md:text-[20px] font-medium mt-10"> {/* Center text on small screens */}
            We Are Your Trusted Partner In Cleanliness. Committed To Excellence, We Manufacture A Range Of High-Quality Cleaning Materials Designed To Meet The Demands Of Modern Living. Our Products Are Crafted With Precision, Ensuring Hygienic Standards And Exceptional Performance. Whether You're Looking For Household Cleaning Solutions Or Commercial-Grade Products, Greenway Products Offers Reliable And Effective Options To Keep Your Spaces Spotless.
          </p>
        </div>
      </div>

      {/* Our Commitment to Quality Section */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="md:w-1/2 flex flex-col justify-center h-full"> {/* Set height to full */}
          <h2 className="text-4xl font-bold mb-4 text-center md:text-left font-bold md:text-[46px] md:leading-[50px]"> {/* Center text on small screens */}
            OUR COMMITMENT TO <span className="bg-sky-400 text-white px-2">QUALITY</span>
          </h2>
          <p className="text-gray-700 leading-relaxed text-center md:text-left md:text-[20px] font-medium mt-10"> {/* Center text on small screens */}
            We Believe That Our Customers Are An Integral Part Of Our Business, Not Outsiders. We're Deeply Committed To Ensuring Their Success By Operating Top-Tier Factories With Excellent Production Capabilities. Our Products Are Designed To Surpass The Varied Needs Of Our Customers.
          </p>
        </div>
        <div className="md:w-1/2">
          <img src={factory2} alt="Cleaning in action" className="w-full" />
        </div>
      </div>
    </div>
  );
};

export default AboutContent;
