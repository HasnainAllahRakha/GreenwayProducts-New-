import React, { useState, useEffect } from "react";

const AboutCustomers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  const logos = [
    {
      id: 1,
      image:
        "https://cdn.dribbble.com/users/1363333/screenshots/11340831/media/a673708391f5a8c0950fc71b1202615c.jpg",
      name: "Carrefour",
    },
    {
      id: 2,
      image:
        "https://play-lh.googleusercontent.com/q_NdONBTkDV03jYhK9HX33qC2q0ISOUCfefys0YKTgzFCJtccAGyHNr91wuhxoLIe9LW",
      name: "Jalal Sons",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/3/31/CSD_Pakistan_Seal.svg/1200px-CSD_Pakistan_Seal.svg.png",
      name: "The Caring Store",
    },
    {
      id: 4,
      image:
        "https://www.logodesign.net/logo/abstract-cuboid-building-4519ld.png",
      name: "Mega Mart",
    },
    {
      id: 5,
      image:
        "https://www.logodesign.net/logo/abstract-wing-building-4516ld.png",
      name: "Techies Hub",
    },
  ];
  useEffect(() => {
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
    handleResize(); // Set the initial value based on the current screen size

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  //Handles prev item to be displayed in slider/card/carousel
  const handlePrev = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex =
        prevIndex === 0 ? logos.length - cardsToShow : prevIndex - 1;
      return newIndex < 0 ? logos.length + newIndex : newIndex;
    });
  };

  //Handles next item to be displayed in slider/card/carousel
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
                src={logo.image}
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
    </div>
  );
};

export default AboutCustomers;
