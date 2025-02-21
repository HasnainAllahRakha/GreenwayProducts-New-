import React, { useState, useEffect } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Clock } from "lucide-react";
import { exhibitionsGet } from "../../../Urls";
import UserEventModal from "../Common/Modals/UserEventModal";
import noimg from "/User/Common/noevent.png"
const EventsSection = () => {

  const [selectedTab, setSelectedTab] = useState("Current");
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState(null);
  const itemsPerPage = 2;

  const getEventDetails = async () => {
    try {
      const response = await fetch(exhibitionsGet);
      if (!response.ok) {
        throw new Error("Failed to fetch event details");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching event details:", error);
      return null;
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      setIsLoading(true);
      try {
        const data = await getEventDetails();
        if (data?.events) {
          setEvents(data.events);
        } else {
          setError("No events found in response");
        }
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEvents();
    console.log(events, "Events are");
  }, []);

  useEffect(() => {
    const filtered = events.filter(
      (event) => event.status === selectedTab.toLowerCase()
    );
    setFilteredEvents(filtered);
    setCurrentPage(1);
  }, [selectedTab, events]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedEvents = filteredEvents.slice(startIndex, endIndex);
  const totalPages = Math.ceil(filteredEvents.length / itemsPerPage);

  // Function to format the date number with consistent width
  const formatDateNumber = (date) => {
    const day = new Date(date).getDate();
    return day.toString().padStart(2, "0");
  };

  return (
    <div className="w-full flex-col isolate_container bg-background">
      <div className="w-full flex flex-col lg:flex-row gap-28 lg:gap-0 justify-center items-center">
        <div className="w-full lg:w-1/2  flex-col space-y-12  ">
          <div>
            <h1 className="heading font-black text-gray-800 text-center ">Events Schedule</h1>
          </div>

          <div className="flex flex-col md:flex-row lg:flex-col gap-3  lg:space-y-12 heading items-center justify-center">
            {[ "Past","Current", "Upcoming",].map((tab, index) => (
              <button
                key={index}
                className={`group w-full lg:w-1/2 button buttontext px-3 rounded flex items-center transition
                  ${
                    selectedTab === tab
                      ? "bg-gray-800 text-white"
                      : "bg-white text-gray-800"
                  }
                  hover:bg-gray-800 hover:text-white`}
                onClick={() => setSelectedTab(tab)}
              >
                <span className="flex-grow text-left flex space-x-6 pl-6">
                  <p>{`0${index+1}`}</p>
                  <p>{tab}</p>
                  </span>
                <div className="w-24 flex justify-start items-center">
                  <span className="flex items-center">
                    <span
                      className={`h-[1px] mt-[0.5px] transition-all duration-500
              ${
                selectedTab === tab
                  ? "w-16 bg-gray-800 group-hover:w-16"
                  : "w-8 bg-gray-800 group-hover:w-16 group-hover:bg-white"
              }`}
                    ></span>
                    <ArrowForwardIosIcon />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full flex flex-col lg:w-1/2">
          <div className="grid grid-rows-1 gap-28">
            {paginatedEvents.length > 0 ? (
              paginatedEvents.map((event) => (
                <div
                  key={event._id}
                  className="flex flex-col md:flex-row  rounded-lg container_difference items-center "
                >
                  {/* Event Image */}
                  <div className="w-56 h-56  relative">
                    <img
                      loading="lazy"
                      src={`${event.bannerImage || noimg}`}
                      alt={event.title}
                      className="  object-cover "
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/Common/noimage.png";
                      }}
                    />
                    <div className="w-full absolute bottom-0 left-1/2 transform -translate-x-1/2 bg-gray-800 text-center rounded">
                      <p className="content text-white">{event.time}</p>
                      {/* <div className="absolute -top-1/2 left-1/2 transform -translate-x-1/2 bg-darkGreen rounded-full flex items-center justify-center text-gray-800 font-bold text-lg border-2 border-gray-800 w-8 h-8">
                        <Clock size={20} />
                      </div> */}
                    </div>
                  </div>
                  {/* Event Details */}
                  <div className="flex flex-col w-full  md:w-1/2">
                    {/* Date Section */}
                    <div className="text-left flex flex-row sm:flex-row items-center justify-center sm:justify-start space-x-3">
                      <div className="text-left flex ">
                        {" "}
                        {/* Fixed width container for date */}
                        <h2 className="title leading-none h-full align-bottom  text-footercolor">
                          {formatDateNumber(event.schedule?.fromDate)}
                        </h2>
                      </div>
                      <div className="flex flex-col">
                        <p className="subheading3  font-semibold text-start text-black">
                          {new Date(event.schedule?.fromDate).toLocaleString(
                            "default",
                            { month: "short" }
                          )}
                        </p>
                        <p className="subheading3 font-semibold text-black">
                          {new Date(event.schedule?.fromDate).toLocaleString(
                            "default",
                            { weekday: "long" }
                          )}
                        </p>
                      </div>
                    </div>
                    {/* Event Info Section */}

                    <div className="">
                      <h3 className="subheading3 font-semibold text-gray-800 leading-tight text-left sm:text-left">
                        {event.title}
                      </h3>
                      <p className="content text-gray-800 mt-1 text-left sm:text-left pb-1">
                        {event.location.length > 40
                          ? `${event.location.substring(0, 40)}...`
                          : event.location}
                      </p>

                      <button
                        onClick={() => {
                          console.log("Event clicked:", event); // Debug log
                          setSelectedEvent(event); // Set the selected event
                          setIsModalOpen(true); // Open the modal
                        }}
                        className="text-gray-800 content font-medium flex items-center mt-2 justify-center sm:justify-start hover:text-lightGreen transition-colors"
                      >
                        <p className="content underline">Show More</p>
                        <span className="no-underline">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center">
                <img
                  src={noimg}
                  alt="No Events"
                  className=" h-auto"
                />
              </div>
            )}
          </div>
          
        </div>
         
      </div>
      <div>
            <div
              className={`mt-20 flex justify-end sm:mr-[80px] ${
                filteredEvents.length === 0 ? "invisible" : ""
              }`}
            >
              <div className="flex items-center">
                {/* Previous Button */}
                <button
                  className={`py-2 px-3 rounded mr-2 text-sm border-[1px] border-black ${
                    currentPage === 1
                      ? "bg-white text-gray-800 cursor-not-allowed opacity-50"
                      : "bg-gray-800 text-white"
                  }`}
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                  ←
                </button>

                {/* Pagination Logic */}
                {/* {[...Array(totalPages)].map((_, index) => {
                  if (
                    index === 0 ||
                    index === totalPages - 1 ||
                    index === currentPage - 1
                  ) {
                    return (
                      <button
                        key={index}
                        className={`py-2 px-3 rounded mr-2 text-sm border-[1px] border-black ${
                          currentPage === index + 1
                            ? "bg-gray-800 text-white"
                            : "bg-white text-gray-800"
                        }`}
                        onClick={() => setCurrentPage(index + 1)}
                      >
                        {index + 1}
                      </button>
                    );
                  }

                  if (
                    (index === 1 && currentPage > 3) ||
                    (index === totalPages - 2 && currentPage < totalPages - 2)
                  ) {
                    return (
                      <span
                        key={index}
                        className="py-2 px-3 mr-2 text-sm border-[1px] border-black rounded"
                      >
                        ...
                      </span>
                    );
                  }

                  return null;
                })} */}

                {/* Next Button */}
                <button
                  className={`py-2 px-3 rounded text-sm border-[1px] border-black ${
                    currentPage === totalPages
                      ? "bg-white text-gray-800 cursor-not-allowed opacity-50"
                      : "bg-gray-800 text-white"
                  }`}
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                  →
                </button>
              </div>
            </div>
          </div>
      <UserEventModal
        event={selectedEvent}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedEvent(null);
        }}
      />
    </div>
  );
};

export default EventsSection;
