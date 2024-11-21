import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../ReuseableComponents/Loader";
import noimage from "../../assets/noimage.png";
import { fetchCategoryUrl } from "../../Urls";
import config from "../../config/config";
import { useNavigate } from "react-router-dom";
import config from "../../config/config";

const ProductCard = ({ name, image, data, subCategoryCount }) => {
  const [imgError, setImgError] = useState(false);
  const navigate = useNavigate();

  return (
    <button
      onClick={() => {
        navigate(`/categoryShow/${data.name}`, {
          state: { categoryData: data },
        });
      }}
    >
      <div className="w-64 h-64 bg-white rounded-lg shadow-md overflow-hidden flex flex-col justify-center items-center group transition-colors duration-300 relative cursor-pointer">
        <div className="overflow-hidden flex justify-center items-center">
          <img
            src={imgError ? noimage : image}
            alt={name}
            className="object-contain w-full h-full"
            onError={() => setImgError(true)}
          />
        </div>

        <div className="absolute inset-0 flex justify-center items-center bg-[rgba(88,173,220,0.72)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-white text-xl font-semibold">{name}</h3>
        </div>

        <div className="p-4 transition-opacity duration-300 group-hover:opacity-0">
          <h3 className="text-[16px] font-light text-center">{name}</h3>
          <p className="text-sm text-gray-600 text-center mt-2">
            Sub-Category: {subCategoryCount}
          </p>
        </div>
      </div>
    </button>
  );
};

const ProductDisplay = () => {
  const [categories, setCategories] = useState([]);
  const [subCategoryCounts, setSubCategoryCounts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategory();
  }, []);

  const fetchCategory = async () => {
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
      setCategories(json.data);
      json.data.forEach((category) => fetchSubCategoryCount(category._id));
    } catch (error) {
    //   console.error("Failed to fetch categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSubCategoryCount = async (categoryId) => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/count/sub-category-count-by-category-id/${categoryId}`
      );

    //   if (!response.ok) throw new Error("Failed to fetch subcategory count");

      const data = await response.json();
      if (data.status) {
        setSubCategoryCounts((prevCounts) => ({
          ...prevCounts,
          [categoryId]: data.count,
        }));
      }
    } catch (error) {
    //   console.error("Error fetching subcategory count:", error);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-gray-100">
      <div className="container mx-auto">
        <div className="py-24 pb-8">
          <div className="max-w-4xl mx-auto text-center px-4">
            <h1 className="text-[23px] md:text-[46px] font-bold mb-4">
              OUR CATEGORIES
            </h1>
            <div className="font-regular text-text text-center">
              <p className="text-base">
                Greenway products categorizes its extensive range into
                easy-to-navigate sections. Explore our categories
              </p>
              <p className="text-base">
                including mops, bins, baskets, and a variety of cleaning liquids
                to find the perfect solutions for every
              </p>
              <p className="text-base">corner of your home.</p>
            </div>
          </div>
        </div>

        <div className="grid items-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-6 px-4 sm:px-8 md:px-12 lg:px-16 w-full max-w-screen-xl mx-auto">
          {categories.map((category) => (
            <ProductCard
              key={category._id}
              name={category.name || "Under Review"}
              data={category}
              image={
                category.image ? `${config.baseUrl}/${category.image}` : noimage
              }
              subCategoryCount={subCategoryCounts[category._id] || 0}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
