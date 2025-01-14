import React, { useState } from "react";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const EventsSection = () => {
  const [selectedTab, setSelectedTab] = useState("Current");
  return (
    <div className="w-full flex isolate_container">
      <div className="w-full flex flex-col lg:flex-row container_difference">
        <div className="w-full lg:w-1/2">
          <div>
            <h1 className="title text-primary">Events Schedule</h1>
          </div>

          <div className="flex flex-col space-y-6 heading">
            {["Current", "Upcoming", "Past"].map((tab, index) => (
              <button
                key={index}
                className={`group w-1/2 button buttontext px-3 rounded flex items-center transition
                  ${
                    selectedTab === tab
                      ? "bg-primary text-white"
                      : "bg-white text-primary"
                  }
                  hover:bg-primary hover:text-primary`}
                onClick={() => setSelectedTab(tab)}
              >
                <span className="flex-grow text-left">{`0${
                  index + 1
                } ${tab}`}</span>
                <div className="w-24 flex justify-start items-center">
                  <span className="flex items-center">
                    <span
                      className={`h-[1px] mt-[0.5px] transition-all duration-500
              ${
                selectedTab === tab
                  ? "w-16 bg-primary group-hover:w-16"
                  : "w-8 bg-primary group-hover:w-16 group-hover:bg-white"
              }`}
                    ></span>
                    <ArrowForwardIosIcon/>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-1/2"></div>
      </div>
    </div>
  );
};

export default EventsSection;
