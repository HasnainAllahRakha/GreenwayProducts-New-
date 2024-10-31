import React from "react";

const Content = ({ items, image1, image2 }) => {
  return (
    <div className="container mx-auto px-12 py-12">
      <div className="flex flex-col lg:flex-row items-center mb-16 gap-8">
        <div className="lg:w-3/5">
          <img
            src={image1}
            alt="Factory interior"
            className="w-full border-2 border-[#58ADDC]"
            style={{
              borderRadius: "60px",
              boxShadow: "0px 6px 5.8px 0px rgba(0, 0, 0, 0.09)",
            }}
          />
        </div>
        <div className="lg:w-1/2 flex flex-col justify-center h-full">
          <h2 className="text-4xl font-bold mb-4 text-center md:text-left font-bold md:text-[46px] leading-snug">
            {items[0].heading1}
            <span className="bg-sky-400 text-white px-2">
              {items[0].heading2}
            </span>
          </h2>
          <p className="text-gray-700 leading-relaxed text-center md:text-left md:text-[20px] font-medium mt-10">
            {items[0].text}
          </p>
        </div>
      </div>
      {items[1] && (
        <div
          className={`flex flex-col lg:flex-row items-center mb-8 gap-8 ${
            items.display ? items.display : ""
          }`}
        >
          <div className="lg:w-1/2 flex flex-col justify-center h-full">
            <h2 className="text-4xl font-bold mb-4 text-center md:text-left font-bold md:text-[46px] leading-snug">
              {items[1].heading1}
              <span className="bg-sky-400 text-white px-2">
                {items[1].heading2}
              </span>
            </h2>
            <p className="text-gray-700 leading-relaxed text-center md:text-left md:text-[20px] font-medium mt-10">
              {items[1].text}
            </p>
          </div>
          <div className="w-auto h-auto">
            <img
              src={image2}
              alt="Cleaning in action"
              className="w-full border-2 border-[#58ADDC]"
              style={{
                borderRadius: "60px",
                boxShadow: "0px 6px 5.8px 0px rgba(0, 0, 0, 0.09)",
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Content;
