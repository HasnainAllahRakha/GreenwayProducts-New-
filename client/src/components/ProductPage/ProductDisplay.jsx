import React, { useEffect, useState } from "react";
import TrolleyWringers from "../../assets/TrolleyWringers.png";
import Chemicals from "../../assets/Chemicals.png";
import CartsTrolleys from "../../assets/CartsTrolleys.png";
import CleaningCloths from "../../assets/CleaningCloths.png";
import Misc from "../../assets/Misc.png";
import MopMicrofiber from "../../assets/MopMicrofiber.png";
import WindowCleaning from "../../assets/WindowCleaning.png";
import SpongesSpiral from "../../assets/SpongesSpiral.png";
import { Link } from "react-router-dom";

const BaseURL = "http://localhost:5000"
const ProductCard = ({ name, image }) => (
  <Link to={`/categoryShow/${name}`}>
   <div className="w-64 h-64 bg-white rounded-lg shadow-md overflow-hidden flex flex-col justify-center items-center group transition-colors duration-300 relative cursor-pointer">
      <div className="overflow-hidden flex justify-center items-center">
        {/* Change object-contain to object-cover */}
        <img src={image} alt={name} className="object-contain w-full h-full" />
      </div>

      <div className="absolute inset-0 flex justify-center items-center bg-[rgba(88,173,220,0.72)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <h3 className="text-white text-xl font-semibold">{name}</h3>
      </div>

      <div className="p-4 transition-opacity duration-300 group-hover:opacity-0">
        <h3 className="text-[16px] font-light text-center">{name}</h3>
      </div>
    </div>
  </Link>
);

const ProductDisplay = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/v1/product", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json(); // Parse the text as JSON
      console.log("Here's the data you requested:", json); // Log the fetched data
      setProducts(json.data); // Assuming the response is an array of products
    } catch (error) {
      console.error("Failed to fetch products:", error); // Log the error
    }
  };
  return (
    <div className="bg-gray-100">
      <div className="container mx-auto px-4">
        <div className="py-32">
          <h1 className="text-[23px] md:text-[46px] font-bold text-center mb-4">
            OUR CATEGORIES
          </h1>
          <p className="text-center mb-2 text-[12px] sm:text-[20px] font-medium">
            Greenway Products Categorizes Its Extensive Range Into
            Easy-To-Navigate Sections.
          </p>
          <p className="text-center mb-8 text-[12px] sm:text-[20px] font-medium">
            Explore Our Categories Including Mops, Bins, Baskets, And A Variety
            Of Cleaning Liquids To Find The Perfect Solutions For Every Corner
            Of Your Home.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-4">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              name={product.category.name}
              image={`${BaseURL}${product.images}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDisplay;
