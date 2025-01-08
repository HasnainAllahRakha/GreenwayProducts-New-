import React from "react";

const Content = ({ items, image2 }) => {
  return (
    <div className="isolate_container">
      <div className="flex flex-col-reverse lg:flex-row items-center container_difference">
        <div className="lg:w-1/2 flex flex-col justify-center h-full  spaceItems">
          <p className=" text-center md:text-left title leading-snug">
            {items[1].heading1}
			<p className="bg-primary text-white inline-block title px-2 py-2">
			{items[1].heading2}
            </p>
           
          </p>
          <p className="text-text leading-relaxed text-center md:text-justify content ">
            {items[1].text}
          </p>
        </div>
        <div className="lg:w-1/2 md:h-[500px] sm:h-auto  overflow-hidden rounded-lg shadow-lg flex justify-center">
          <img
            src={image2}
            alt="Factory interior"
            className="w-full rounded-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Content;
