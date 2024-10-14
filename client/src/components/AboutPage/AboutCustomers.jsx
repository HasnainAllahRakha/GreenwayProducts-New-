import React, { useState } from 'react';

const AboutCustomers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const logos = [
    {
      id: 1,
      image:
        'https://cdn.dribbble.com/users/1363333/screenshots/11340831/media/a673708391f5a8c0950fc71b1202615c.jpg',
      name: 'Carrefour',
    },
    {
      id: 2,
      image:
        'https://play-lh.googleusercontent.com/q_NdONBTkDV03jYhK9HX33qC2q0ISOUCfefys0YKTgzFCJtccAGyHNr91wuhxoLIe9LW',
      name: 'Jalal Sons',
    },
    {
      id: 3,
      image:
        'https://upload.wikimedia.org/wikipedia/en/thumb/3/31/CSD_Pakistan_Seal.svg/1200px-CSD_Pakistan_Seal.svg.png',
      name: 'The Caring Store',
    },
    {
      id: 4,
      image:
        'https://www.logodesign.net/logo/abstract-cuboid-building-4519ld.png',
      name: 'Mega Mart',
    },
    {
      id: 5,
      image:
        'https://www.logodesign.net/logo/abstract-wing-building-4516ld.png',
      name: 'Techies Hub',
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex === 0 ? 0 : prevIndex - 1;
      return Math.max(0, newIndex);
    });
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => {
      const newIndex = prevIndex === logos.length - 3 ? logos.length - 3 : prevIndex + 1;
      return Math.min(newIndex, logos.length - 3);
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
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mr-2"
        >
          Prev
        </button>

        <div className="flex space-x-8 mb-10 items-center">
         
          {logos.slice(currentIndex, currentIndex + 1).map((logo) => (
            <div
              key={logo.id}
              className="w-60 h-44 bg-white rounded shadow-lg p-4 flex items-center justify-center"
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="w-full h-full object-contain"
              />
            </div>
          ))}

        
          {currentIndex + 1 < logos.length && (
            <div className="hidden md:flex">
              {logos.slice(currentIndex + 1, currentIndex + 2).map((logo) => (
                <div
                  key={logo.id}
                  className="w-60 h-44 bg-white rounded shadow-lg p-4 flex items-center justify-center" 
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}

          {currentIndex + 2 < logos.length && (
            <div className="hidden lg:flex">
              {logos.slice(currentIndex + 2, currentIndex + 3).map((logo) => (
                <div
                  key={logo.id}
                  className="w-60 h-44 bg-white rounded shadow-lg p-4 flex items-center justify-center"
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleNext}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline ml-2"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AboutCustomers;
