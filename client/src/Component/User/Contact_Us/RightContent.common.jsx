import React from "react";

const Content = ({ items, image1 }) => {
  return (
    <div className="isolate_container mb-24">
      <div className="flex flex-col lg:flex-row items-center container_difference">
        <div className="lg:w-1/2 md:h-[500px] sm:h-auto  overflow-hidden rounded-lg shadow-lg flex justify-center">
          <img
            src={image1}
            alt="Factory interior"
            className="w-full rounded-lg"
          />
        </div>

        <div className="lg:w-1/2 flex flex-col justify-center h-full  spaceItems">
        <p className=" text-center md:text-left title leading-snug">
            {items[0].heading1}
			<p className="bg-primary text-white inline-block title px-2 py-2">
			{items[0].heading2}
            </p>
           
          </p>
          <p className="text-text leading-relaxed text-center md:text-justify content ">
            {items[0].text}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Content;
