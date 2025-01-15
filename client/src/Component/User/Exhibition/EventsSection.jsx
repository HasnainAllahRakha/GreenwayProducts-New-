import React, { useState, useEffect } from "react";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Clock } from "lucide-react";
import { exhibitionsGet } from "../../../Urls";
import UserEventModal from "../Common/Modals/UserEventModal";

const EventsSection = () => {
  const dummyEvents = [
    {
      title: "Tech Conference 2025",
      description1: "A premier event for tech enthusiasts.",
      location: "San Francisco, CA",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-15",
        toDate: "2025-03-17",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },
    {
      title: "Startup Pitch Night",
      description1: "Pitch your startup idea to top investors.",
      location: "New York, NY",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-20",
        toDate: "2025-03-20",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },
    {
      title: "AI Workshop",
      description1: "Learn the basics of AI and Machine Learning.",
      location: "Austin, TX",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-10",
        toDate: "2025-03-12",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },
    {
      title: "Design Thinking Bootcamp",
      description1: "A hands-on workshop for creative problem-solving.",
      location: "Los Angeles, CA",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-05",
        toDate: "2025-03-06",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },
    {
      title: "Health & Wellness Expo",
      description1: "Discover the latest in health and wellness.",
      location: "Seattle, WA",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-18",
        toDate: "2025-03-19",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },
    {
      title: "Green Energy Summit",
      description1: "Explore renewable energy innovations.",
      location: "Denver, CO",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-22",
        toDate: "2025-03-23",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },
    {
      title: "Blockchain Hackathon",
      description1: "A weekend of blockchain innovation.",
      location: "Chicago, IL",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-03-25",
        toDate: "2025-03-27",
      },
      time: "10:00-4:00 pm",
      status: "current",
    },

    // 7 "upcoming" events

    {
      title: "Future of Finance Summit",
      description1: "The latest trends in finance and fintech.",
      location: "Miami, FL",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2025-04-10",
        toDate: "2025-04-12",
      },
      time: "10:00-4:00 pm",
      status: "upcoming",
    },

    // Add 6 more "upcoming" events...

    // 7 "past" events

    {
      title: "Winter Sports Expo",
      description1: "Gear up for the winter season.",
      location: "Salt Lake City, UT",
      bannerImage: "https://via.placeholder.com/600x300",
      images: [
        "https://via.placeholder.com/300x200",
        "https://via.placeholder.com/300x200",
      ],
      schedule: {
        fromDate: "2024-12-10",
        toDate: "2024-12-12",
      },
      time: "10:00-4:00 pm",
      status: "past",
    },

    // Add 6 more "past" events...
  ];

  const [selectedTab, setSelectedTab] = useState("Current");
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState(null);
  const itemsPerPage = 3;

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
    const filtered = dummyEvents.filter(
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
    <div className="w-full flex isolate_container bg-primary/20">
      <div className="w-full flex flex-col lg:flex-row container_difference">
        <div className="w-full lg:w-1/2 space-y-6">
          <div>
            <h1 className="title text-primary">Events Schedule</h1>
          </div>

          <div className="flex flex-col space-y-6 heading">
            {["Current", "Upcoming", "Past"].map((tab, index) => (
              <button
                key={index}
                className={`group w-full lg:w-1/2 button buttontext px-3 rounded flex items-center transition
                  ${
                    selectedTab === tab
                      ? "bg-primary text-white"
                      : "bg-white text-primary"
                  }
                  hover:bg-primary hover:text-white`}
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
                    <ArrowForwardIosIcon />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="w-full flex flex-col lg:w-1/2">
          <div className="grid grid-cols-1 lg:grid-rows-1 gap-28">
            {paginatedEvents.length > 0 ? (
              paginatedEvents.map((event) => (
                <div
                  key={event._id}
                  className="flex flex-col lg:flex-row bg-bgGray rounded-lg container_difference"
                >
                  {/* Event Image */}
                  <div className="w-full lg:w-1/4 h-auto relative">
                    <img
                      loading="lazy"
                      src={`${event.images[0] || "/defaultimage/noimage.png"}`}
                      alt={event.title}
                      className="w-full h-auto object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/Common/noimage.png";
                      }}
                    />
                    <div className="w-full absolute bottom-[-14px] left-1/2 transform -translate-x-1/2 bg-primary/40 text-center rounded">
                      <p className="text-darkGreen">{event.time}</p>
                      {/* <div className="absolute -top-1/2 left-1/2 transform -translate-x-1/2 bg-darkGreen rounded-full flex items-center justify-center text-primary font-bold text-lg border-2 border-primary w-8 h-8">
                        <Clock size={20} />
                      </div> */}
                    </div>
                  </div>
                  {/* Event Details */}
                  <div className="flex-grow flex flex-col ">
                    {/* Date Section */}
                    <div className="text-darkGreen text-center flex flex-row sm:flex-row justify-center sm:justify-start mb-4 sm:mb-0 sm:w-[200px]">
                      <div className="text-left">
                        {" "}
                        {/* Fixed width container for date */}
                        <h2 className="heading leading-none">
                          {formatDateNumber(event.schedule?.fromDate)}
                        </h2>
                      </div>
                      <div className="flex flex-col">
                        <p className="content font-semibold text-start text-black">
                          {new Date(event.schedule?.fromDate).toLocaleString(
                            "default",
                            { month: "short" }
                          )}
                        </p>
                        <p className="content text-black font-semibold">
                          {new Date(event.schedule?.fromDate).toLocaleString(
                            "default",
                            { weekday: "long" }
                          )}
                        </p>
                      </div>
                    </div>
                    {/* Event Info Section */}

                    <div className="flex-grow">
                      <h3 className="text-base font-semibold text-gray-800 leading-tight text-center sm:text-left pb-1">
                        {event.title}
                      </h3>
                      <p className="content text-gray-600 mt-1 text-center sm:text-left pb-1">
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
                        className="text-primary content font-medium flex items-center mt-2 justify-center sm:justify-start hover:text-lightGreen transition-colors"
                      >
                        <p className="underline">Show More</p>
                        <span className="no-underline">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center">
                <img
                  src="/exhibitionsimages/noEvent.svg"
                  alt="No Events"
                  className="w-full h-auto"
                />
              </div>
            )}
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
                      ? "bg-white text-primary cursor-not-allowed opacity-50"
                      : "bg-primary text-white"
                  }`}
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                  ←
                </button>

                {/* Pagination Logic */}
                {[...Array(totalPages)].map((_, index) => {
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
                            ? "bg-primary text-white"
                            : "bg-white text-primary"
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
                })}

                {/* Next Button */}
                <button
                  className={`py-2 px-3 rounded text-sm border-[1px] border-black ${
                    currentPage === totalPages
                      ? "bg-white text-primary cursor-not-allowed opacity-50"
                      : "bg-primary text-white"
                  }`}
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                  →
                </button>
              </div>
            </div>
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
