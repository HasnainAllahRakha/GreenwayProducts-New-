import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../Common/Loader";
import noimage from "/Common/noimage.png";
import { fetchCategoryUrl } from "../../../Urls";
import config from "../../../Config/config";
import { useNavigate } from "react-router-dom";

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
      <div className="w-full h-[400px] bg-white rounded-lg shadow-xl overflow-hidden flex flex-col justify-center items-center group transition-colors duration-300 relative cursor-pointer">
        <div className="overflow-hidden flex justify-center items-center">
          <img
            src={imgError ? noimage : image}
            alt={name}
            className="object-contain w-full h-full"
            onError={() => setImgError(true)}
          />
        </div>

        <div className="absolute inset-0 flex justify-center items-center bg-[rgba(0,0,0,0.30)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-white heading">{name}</h3>
        </div>

        <div className="p-4 transition-opacity duration-300 group-hover:opacity-0">
          <h3 className="content text-center">{name}</h3>
          <p className="minicontent text-gray-600 text-center">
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
      // Sort categories alphabetically by name
      const sortedCategories = json.data.sort((a, b) =>
        (a.name || "").localeCompare(b.name || "")
      );

      setCategories(sortedCategories);

      sortedCategories.forEach((category) =>
        fetchSubCategoryCount(category._id)
      );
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
    <div className="child_container  bg-gray-100 flex-col space-y-6">
      <div className="w-full text-center flex-col space-y-6 items-center justify-center">
        <h1 className="heading font-black">OUR CATEGORIES</h1>

        <p className="content ">
          <p>
          Greenway products categorizes its extensive range into
          easy-to-navigate sections. Explore our categories including mops,
          </p>
          <p>
          bins, baskets, and a variety of cleaning liquids to find the perfect
          solutions for every corner of your home
          </p>
          
         
        </p>
      </div>

      <div className="grid items-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6  place-items-center">
        {categories.map((category) => (
          <ProductCard
            key={category._id}
            name={category.name || "Under Review"}
            data={category}
            image={category.image ? category.image : noimage}
            subCategoryCount={subCategoryCounts[category._id] || 0}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductDisplay;
