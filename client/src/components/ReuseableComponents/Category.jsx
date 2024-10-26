import React, { useState, useEffect, useMemo } from "react";
import { fetchCategoryUrl, baseUrl } from "../../Urls";
import Loader from "./Loader";

export function Category({ shouldDisplay }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoriesPerPage, setCategoriesPerPage] = useState(4);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  const updateCategoriesPerPage = () => {
    if (window.innerWidth <= 640) setCategoriesPerPage(1);
    else if (window.innerWidth <= 1024) setCategoriesPerPage(2);
    else setCategoriesPerPage(4);
  };

  const fetchCategory = async () => {
    setLoading(true); // Set loading to true before fetching
    setError(null); // Reset error state

    try {
      const response = await fetch(fetchCategoryUrl, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      console.log("Here's the data you requested:", json);
      setCategories(json.data);
    } catch (error) {
      setError("Failed to fetch categories: Server or Internet error."); // Set error message
      console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false); // Set loading to false after fetching
    }
  };

  useEffect(() => {
    fetchCategory();
    updateCategoriesPerPage();
    window.addEventListener("resize", updateCategoriesPerPage);
    return () => window.removeEventListener("resize", updateCategoriesPerPage);
  }, []);

  const moveLeft = () => {
    setCurrentIndex((prevIndex) => {
      return (
        (prevIndex - categoriesPerPage + categories.length) % categories.length
      );
    });
  };

  const moveRight = () => {
    setCurrentIndex((prevIndex) => {
      return (prevIndex + categoriesPerPage) % categories.length;
    });
  };

  

  const visibleCategories = useMemo(() => {
    const startIndex = currentIndex % categories.length;
    return categories
      .slice(startIndex)
      .concat(categories.slice(0, startIndex))
      .slice(0, categoriesPerPage);
  }, [currentIndex, categoriesPerPage, categories]);

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <h2
        className="text-4xl font-bold text-center mb-4 text-gray-800"
        style={{ display: shouldDisplay ? "none" : "block" }}
      >
        Our Categories
      </h2>

      {loading && <Loader />} {/* Show loader while fetching */}

      {error && (
        <div className="text-red-500 text-center mb-4">
          {error} {/* Display error message */}
        </div>
      )}

      <div className="flex items-center justify-between relative mx-auto lg:mx-15">
        <button
          onClick={moveLeft}
          className="bg-primary w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary transition duration-300 text-white"
        >
          ❮
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 px-8 sm:px-12 md:px-16 lg:px-20 flex-grow mt-6">
          {visibleCategories.map((item, index) => (
            <div
              key={`${currentIndex}-${index}`}
              className="flex flex-col items-center pt-6 transition-all duration-500 ease-out"
            >
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-2 border-blue-500 flex items-center justify-center bg-gray-100 overflow-hidden">
                <img
                  src={`${baseUrl}${item.image}`}
                  alt={item.name}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    e.target.src = ""; // Hide broken images
                    e.target.alt = item.name;
                  }}
                />
              </div>
              <h3 className="mt-4 sm:mt-7 text-base sm:text-lg font-medium text-center">
                {item.name}
              </h3>
            </div>
          ))}
        </div>

        <button
          onClick={moveRight}
          className="bg-primary w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary transition duration-300 text-white"
        >
          ❯
        </button>
      </div>
    </div>
  );
}

export default Category;
