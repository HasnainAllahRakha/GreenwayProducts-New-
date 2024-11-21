import React, { useState, useEffect, useMemo } from "react";
import Loader from "./Loader";
import noimage from "../../assets/noimage.png";
import { subCategoryUrl, subCategoryBasedProduct, subCategoryProductCount } from "../../Urls";
import config from "../../config/config";

export function SubCategory({ shouldDisplay, categoryId, onSubCategoryClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoriesPerPage, setCategoriesPerPage] = useState(4);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productCounts, setProductCounts] = useState({});

  const updateCategoriesPerPage = () => {
    if (window.innerWidth <= 640) setCategoriesPerPage(1);
    else if (window.innerWidth <= 1024) setCategoriesPerPage(2);
    else setCategoriesPerPage(4);
  };

  const fetchCategory = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${config.baseUrl}${subCategoryUrl}${categoryId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      // console.log("Fetched sub-categories:", json);
      setCategories(json.data);

      // Fetch product counts for each subcategory
    
      json.data.forEach((subcategory) => {
        // console.log("The subcategory id is", subcategory._id);
        fetchProductCount(subcategory._id);
      });
      
    } catch (error) {
      setError("Failed to fetch sub-categories: Server or Internet error.");
      console.error("Failed to fetch categories", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductCount = async (subcategoryId) => {
    try {
      const response = await fetch(`${config.baseUrl}${subCategoryProductCount}${subcategoryId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
  
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
  
      const json = await response.json();
      setProductCounts((prevCounts) => ({
        ...prevCounts,
        [subcategoryId]: json.productCounts !== undefined ? json.productCounts : 0, // Set to 0 if productCounts is undefined
      }));
    } catch (error) {
      console.error(`Failed to fetch product count for subcategory ${subcategoryId}`, error);
      setProductCounts((prevCounts) => ({
        ...prevCounts,
        [subcategoryId]: 0, // Ensure 0 is set even in case of an error
      }));
    }
  };
  

  useEffect(() => {
    fetchCategory();
    updateCategoriesPerPage();
    window.addEventListener("resize", updateCategoriesPerPage);

    return () => window.removeEventListener("resize", updateCategoriesPerPage);
  }, []);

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
        Sub Categories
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
          {visibleCategories.length > 0 ? (
            visibleCategories.map((item, index) => (
              <div
                key={`${item._id}-${index}`}
                className="flex flex-col items-center pt-6 transition-all duration-500 ease-out"
              >
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-2 border-gray flex items-center justify-center bg-gray-100 overflow-hidden">
                  <button
                    onClick={() => onSubCategoryClick(item._id)}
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
                <p className="text-sm text-gray-600">
                  {productCounts[item._id] !== undefined
                    ? `Total Products: ${productCounts[item._id]}`
                    : "Loading..."}
                </p>
              </div>
            ))
          ) : (
            <div className="text-center col-span-full mt-6">
              <p className="text-lg font-semibold text-gray-600">
                No subcategory available
              </p>
            </div>
          )}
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

export default SubCategory;
