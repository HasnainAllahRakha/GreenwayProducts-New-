import React, { useState } from "react";
import Banner1 from "../../assets/Banner1.png";

const Carousel = () => {
  const slides = [
    {
      id: 1,
      image: Banner1,
      name: "Carrefour",
    },
    {
      id: 2,
      image: Banner1,
      name: "Carrefour",
    },
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto">
    <div className="overflow-hidden relative">
      <div
        className="flex transition-transform duration-300 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="w-full flex-shrink-0 flex justify-center items-center"
          >
            {/* Set width and height on the div */}
            <div className="w-[200px] h-[200px] sm:w-[400px] sm:h-[200px] md:w-[600px] md:h-[300px] lg:w-[800px] lg:h-[400px]">
              <img
                src={slide.image}
                alt={slide.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>
  
      {/* Previous Button */}
      <button
        onClick={handlePrev}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-primary font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12 md:ml-4 ml-2"
      >
        ❮
      </button>
  
      {/* Next Button */}
      <button
        onClick={handleNext}
        className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-primary font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12 md:mr-4 mr-2"
      >
        ❯
      </button>
    </div>
  </div>
  
  );
};

export default Carousel;
