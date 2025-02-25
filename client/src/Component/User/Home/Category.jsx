import React, { useState, useEffect, useMemo } from "react";
import { fetchCategoryUrl } from "../../../Urls";
import Loader from "../Common/Loader";
import noimage from "/Common/noimage.png";
import { useNavigate } from "react-router-dom";
import config from "../../../Config/config";

export function Category({ shouldDisplay }) {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoriesPerPage, setCategoriesPerPage] = useState(4);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subCategoryCounts, setSubCategoryCounts] = useState({});

  const updateCategoriesPerPage = () => {
	if (window.innerWidth <= 425) setCategoriesPerPage(1);
	else if (window.innerWidth <= 768) setCategoriesPerPage(1);
	else if (window.innerWidth <= 1024) setCategoriesPerPage(3);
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

      // Sort categories alphabetically by name
      const sortedCategories = json.data.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setCategories(sortedCategories);
    } catch (error) {
      setError("Failed to fetch categories: Server or Internet error.");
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
        // console.warn(
        //   `Failed to fetch subcategory count for category ID: ${categoryId}`
        // );

        return; // Exit early
      }

      const data = await response.json();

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
      //   console.error("Error fetching subcategory count:", error);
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

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => {
      return (
        (prevIndex - categoriesPerPage + categories.length) % categories.length
      );
    });
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => {
      return (prevIndex + categoriesPerPage) % categories.length;
    });
  };

  return (
    <div className="child_container space-y-6">
      <h2 className="text-center heading font-black">OUR CATEGORIES</h2>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full flex justify-between items-center">
          <button
            onClick={handlePrev}
            className=" button-gradient hover:reverse-button-gradient font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12"
          >
            ❮
          </button>
          {visibleCategories.map((item, index) => (
            <div
              key={`${item._id}-${index}`}
              className="flex flex-col items-center transition-all duration-500 ease-out rounded p-4 justify-center"
            >
              <button
                onClick={() => {
                  navigate(`/categoryShow/${item.name}`, {
                    state: { categoryData: item }, // Pass all data here
                  });
                }}
                className="h-48 rounded-full w-48 border-2 border-gray flex items-center justify-center bg-gray-100 overflow-hidden focus:outline-none"
              >
                <img
                  src={`${item.image}`}
                  alt={item.name}
                  className="object-cover w-full h-full"
                  onError={(e) => {
                    e.target.src = noimage;
                  }}
                />
              </button>

              <h3 className="content text-center">{item.name}</h3>
              <h3 className="font-light text-center minicontent">
                Sub-Category: {subCategoryCounts[item._id] || 0}
              </h3>
            </div>
          ))}
		   <button
            onClick={handleNext}
            className=" button-gradient hover:reverse-button-gradient transition-all duration-300 font-bold py-2 px-4 rounded-full text-white w-12 h-12"
          >
            ❯
          </button>
         
        </div>
      )}
    </div>
  );
}

export default Category;
