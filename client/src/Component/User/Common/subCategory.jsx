import React, { useState, useEffect, useMemo } from "react";
import Loader from "./Loader";
import noimage from "/Common/noimage.png";
import {
  subCategoryUrl,
  subCategoryBasedProduct,
  subCategoryProductCount,
} from "../../../Urls";
import config from "../../../Config/config";

export function SubCategory({ shouldDisplay, categoryId, onSubCategoryClick }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categoriesPerPage, setCategoriesPerPage] = useState(4);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [productCounts, setProductCounts] = useState({});

  const updateCategoriesPerPage = () => {
	if (window.innerWidth <= 425) setCategoriesPerPage(1);
	else if (window.innerWidth <= 768) setCategoriesPerPage(2);
	else if (window.innerWidth <= 1024) setCategoriesPerPage(3);
	else setCategoriesPerPage(4);
  };

  const fetchCategory = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${config.baseUrl}${subCategoryUrl}${categoryId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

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
      const response = await fetch(
        `${config.baseUrl}${subCategoryProductCount}${subcategoryId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setProductCounts((prevCounts) => ({
        ...prevCounts,
        [subcategoryId]:
          json.productCounts !== undefined ? json.productCounts : 0, // Set to 0 if productCounts is undefined
      }));
    } catch (error) {
      console.error(
        `Failed to fetch product count for subcategory ${subcategoryId}`,
        error
      );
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
   <div className="child_container space-y-6">
      <h2 className="text-center heading font-black"> SUB CATEGORIES
	  </h2>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full flex justify-between items-center">
          <button
            onClick={moveLeft}
            className="button-gradient hover:reverse-button-gradient font-bold py-2 px-4 rounded-full  transition duration-300 text-white w-12 h-12"
          >
            ❮
          </button>
          {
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
                      src={`${item.image}`}
                      alt={item.name}
                      className="object-cover w-full h-full"
                      onError={(e) => {
                        e.target.src = noimage;
                      }}
                    />
                  </button>
                </div>
                <h3 className="mt-4 sm:mt-7 content text-center">
                  {item.name}
                </h3>
                <p className="minicontent text-gray-600">
                  {productCounts[item._id] !== undefined
                    ? `Total Products: ${productCounts[item._id]}`
                    : "Loading..."}
                </p>
              </div>
            
          ))}
		   <button
            onClick={moveRight}
            className="button-gradient hover:reverse-button-gradient font-bold py-2 px-4 rounded-full  transition duration-300 text-white w-12 h-12"
          >
            ❯
          </button>
         
        </div>
      )}
    </div>
  );
}

export default SubCategory;
