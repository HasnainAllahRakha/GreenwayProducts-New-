import React, { useState, useEffect } from "react";
import { baseUrl, AboutCustomersUrl } from "../../Urls";
import Loader from "../../components/ReuseableComponents/Loader";

const AboutCustomers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);
  const [loading, setLoading] = useState(true);
  const [logos, setLogos] = useState([]);

  const fetchAboutCustomers = async () => {
    try {
      const response = await fetch(`${baseUrl}${AboutCustomersUrl}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setLogos(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch potential Customers:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAboutCustomers();
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1); // Show 1 card on small screens (mobile)
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2); // Show 2 cards on medium screens (tablets)
      } else {
        setCardsToShow(3); // Show 3 cards on large screens (desktop)
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex =
        prevIndex === 0 ? logos.length - cardsToShow : prevIndex - 1;
      return newIndex < 0 ? logos.length + newIndex : newIndex;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = (prevIndex + 1) % logos.length;
      return newIndex > logos.length - cardsToShow ? 0 : newIndex;
    });
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-center text-2xl font-bold mb-4 mt-10">
        TRUSTED BY PROFESSIONALS
      </h2>

      {loading ? (
        <Loader />
      ) : (
        <div className="flex justify-center items-center">
          <button
            onClick={handlePrev}
            className="bg-primary font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12 md:mr-8 mr-2"
          >
            ❮
          </button>

          <div className="flex space-x-8 mb-10 items-center lg:gap-14">
            {logos.slice(currentIndex, currentIndex + cardsToShow).map((logo) => (
              <div
                key={logo.id}
                className="w-60 h-44 bg-white rounded shadow-xl p-4 flex items-center justify-center"
                style={{
                  marginTop: "10px",
                  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.5)",
                }}
              >
                <img
                  src={`${baseUrl}/${logo.image}`}
                  alt={logo.name}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="bg-primary font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12 md:ml-8 ml-2"
          >
            ❯
          </button>
        </div>
      )}
    </div>
  );
};

export default AboutCustomers;
