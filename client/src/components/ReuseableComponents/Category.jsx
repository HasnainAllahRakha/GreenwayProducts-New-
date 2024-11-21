import React, { useState, useEffect, useMemo } from "react";
import { fetchCategoryUrl } from "../../Urls";
import Loader from "./Loader";
import noimage from "../../assets/noimage.png";
import { useNavigate } from "react-router-dom";
import config from "../../config/config";

export function Category({ shouldDisplay }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoriesPerPage, setCategoriesPerPage] = useState(4);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subCategoryCounts, setSubCategoryCounts] = useState({});

  const updateCategoriesPerPage = () => {
    if (window.innerWidth <= 640) setCategoriesPerPage(1);
    else if (window.innerWidth <= 1024) setCategoriesPerPage(2);
    else setCategoriesPerPage(4);
  };

  const fetchCategory = async () => {
    setLoading(true);
    setError(null);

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
      // console.log("Fetched categories:", json);
      setCategories(json.data);
    } catch (error) {
      setError("Failed to fetch categories: Server or Internet error.");
      // console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch subcategory count for each category
  const fetchSubCategoryCount = async (categoryId) => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/count/sub-category-count-by-category-id/${categoryId}`
      );

      if (!response.ok) {
        console.warn(
          `Failed to fetch subcategory count for category ID: ${categoryId}`
        );

        return; // Exit early
      }

      const data = await response.json();
	  console.log(data);

      if (data && data.status) {
        // Assuming the API returns an object with a "count" property
        const { count } = data;
        setSubCategoryCounts((prevCounts) => ({
          ...prevCounts,
          [categoryId]: count,
        }));
      } else if (data === null) {
        // Gracefully handle when data is null
        console.warn(`No count available for category ID: ${categoryId}`);
      } else {
        console.warn(`Failed to retrieve count for category ID: ${categoryId}`);
      }
    } catch (error) {
      console.error("Error fetching subcategory count:", error);
    }
  };

  useEffect(() => {
    fetchCategory();
    updateCategoriesPerPage();
    window.addEventListener("resize", updateCategoriesPerPage);

    return () => window.removeEventListener("resize", updateCategoriesPerPage);
  }, []);

  useEffect(() => {
    if (categories.length > 0) {
      categories.forEach((item) => fetchSubCategoryCount(item._id));
    }
  }, [categories]);

  const visibleCategories = useMemo(() => {
    const startIndex = currentIndex % categories.length;
    return categories
      .slice(startIndex)
      .concat(categories.slice(0, startIndex))
      .slice(0, categoriesPerPage);
  }, [currentIndex, categoriesPerPage, categories]);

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

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <h2
        className="text-4xl font-bold uppercase text-center mb-4 text-gray-800"
        style={{ display: shouldDisplay ? "none" : "block" }}
      >
        Our Categories
      </h2>
      {loading && <Loader />}
      {error && <div className="text-red-500 text-center mb-4">{error}</div>}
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
              key={`${item._id}-${index}`}
              className="flex flex-col items-center pt-6 transition-all duration-500 ease-out"
            >
              <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-2 border-gray flex items-center justify-center bg-gray-100 overflow-hidden">
                <button
                  onClick={() => {
                    navigate(`/categoryShow/${item.name}`, {
                      state: { categoryData: item }, // Pass all data here
                    });
                  }}
                  className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-2 border-gray flex items-center justify-center bg-gray-100 overflow-hidden focus:outline-none"
                >
                  <img
                    src={`${config.baseUrl}/${item.image}`}
                    alt={item.name}
                    className="object-cover w-full h-full"
                    onError={(e) => {
                      e.target.src = noimage;
                    }}
                  />
                </button>
              </div>
              <h3 className="mt-4 sm:mt-7 text-base sm:text-lg font-medium text-center">
                {item.name}
              </h3>
              <h3 className="mt-2 text-base sm:text-sm font-light text-center">
                Sub-Category: {subCategoryCounts[item._id] || 0}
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
