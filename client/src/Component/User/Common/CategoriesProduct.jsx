// PremiumCollection.js
import React, { useState, useEffect } from "react";
import ProductModal from "./Modals/ProductModal";
import noImage from "/Common/noimage.png";
import { useNavigate } from "react-router-dom";
import config from "../../../Config/config";
import { categoryBasedProduct, subCategoryBasedProduct } from "../../../Urls";
import Loader from "./Loader";

const ProductCards = ({ categoryId, check }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const navigate = useNavigate(); // Ensure useNavigate is called here
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state

  //fetch products base on category id
  const fetchProducts = async () => {
    setIsLoading(true); // Start loading
    try {
      const response = await fetch(
        `${config.baseUrl}${categoryBasedProduct}${categoryId}`, // Fetch products based on the category Id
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
      setProducts(json.data); // Assuming the response contains an array of products
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false); // Stop loading after the fetch operation
    }
  };

  //fetch products base on subCategory id
  const fetchProductsSubCategory = async () => {
    setIsLoading(true); // Start loading
    try {
      const response = await fetch(
        `${config.baseUrl}${subCategoryBasedProduct}${categoryId}`, // Fetch products based on the category Id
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
      setProducts(json.data); // Assuming the response contains an array of products
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setIsLoading(false); // Stop loading after the fetch operation
    }
  };

  useEffect(() => {
    if (check === "subCategory") {
      fetchProductsSubCategory();
    } else {
      fetchProducts();
    }
  }, [categoryId, check]);

  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6; // Number of products to display per page

  // Get current products for the page
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = products.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // Calculate total pages
  const totalPages = Math.ceil(products.length / productsPerPage);

  // Handle page change
  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to the top smoothly
  };

  // Calculate page numbers to show
  const getPaginationNumbers = () => {
    const paginationNumbers = [];
    if (totalPages <= 2) {
      for (let i = 1; i <= totalPages; i++) {
        paginationNumbers.push(i);
      }
    } else {
      if (currentPage > 1) {
        paginationNumbers.push(currentPage - 1);
      }
      paginationNumbers.push(currentPage);
      if (currentPage < totalPages) {
        paginationNumbers.push(currentPage + 1);
      }
    }
    return paginationNumbers;
  };

  const paginationNumbers = getPaginationNumbers();

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  if (!products) {
    return <div>Loading...</div>;
  }

  return (
    <div className="isolate_container space-y-6 ">
      <div className="flex justify-center items-center sm:py-4 py-2 bg-[#f7f7f7] rounded-xl w-full p-0">
        <h2 className="heading font-black text-center text-gray-800 uppercase">
          Products
        </h2>
      </div>

      <div className="w-full ">
       
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mx-auto">
            {isLoading ? (
              <Loader /> // Display Loader while fetching
            ) : products.length > 0 ? (
              currentProducts.map((product, index) => (
                <ProductCard
                  key={index}
                  product={product}
                  handleOpenModal={handleOpenModal}
                  navigate={navigate}
                />
              ))
            ) : (
              <div className="text-center text-gray-600 content col-span-3 capitalize">
                No products available
              </div>
            )}
          </div>
       

        <ProductModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          product={selectedProduct}
        />
      </div>
      {/* Dynamic Pagination Controls */}
      <div className="flex justify-between items-center mt-8 bg-gray-100 p-4 rounded-md">
        <div className="text-text font-regular pl-4 md:pl-7 text-sm md:text-base">
          Showing Products {products.length ? indexOfFirstProduct + 1 : 0} to{" "}
          {Math.min(indexOfLastProduct, products.length)} of {products.length}
        </div>

        <div className="flex items-center space-x-2 ml-auto">
          {paginationNumbers.map((number) => (
            <button
              key={number}
              onClick={() => handlePageClick(number)}
              className={`flex items-center justify-center w-10 h-10 border rounded-lg cursor-pointer transition duration-300 ${
                currentPage === number
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-primary border-gray-400 hover:bg-gray-200"
              }`}
            >
              {number}
            </button>
          ))}
          {currentPage < totalPages && (
            <button
              onClick={() => handlePageClick(currentPage + 1)}
              className="flex items-center justify-center w-10 h-10 bg-white text-primary border border-gray-400 rounded-lg cursor-pointer hover:bg-gray-200 transition duration-300 ml-2"
            >
              <span className="text-md">❯</span> {/* Next Arrow */}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const ProductCard = ({ product, handleOpenModal, navigate }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="bg-[#f7f7f7] rounded-lg overflow-hidden transition-shadow duration-300"
      style={{
        boxShadow: isHovered
          ? "0 6px 14px rgba(0, 0, 0, 0.2)" // Black shadow when hovered
          : "0 4px 10px rgba(0, 0, 0, 0.1)", // Black shadow in normal state
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="flex items-center justify-center sm:h-[400px] h-[350px] relative overflow-hidden  ">
        <img
          src={`${product.images[0]}`}
          alt={product.name}
          className={`transition-transform duration-300 ${
            isHovered ? "scale-95" : "scale-100"
          } w-full h-full object-contain`}
          onError={(e) => (e.target.src = noImage)}
        />
         {/* Overlay Image */}
         <img
          src="/User/Home/PremiumCollection/bg.svg"
          alt="Overlay Effect"
          className="absolute -bottom-24  left-0 w-full object-contain z-10 pointer-events-none"
        />

        {/* Overlay and Buttons on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
            <button
              onClick={() => {
                // console.log("Navigating to /contactus");
                navigate("/contactus"); // Use navigate here
              }}
              className="bg-white text-text rounded-md font-medium py-2 px-4 mb-2 w-48 hover:reverse-button-gradient hover:text-white transition duration-300"
            >
              GET QUOTE
            </button>

            <button
              onClick={() => handleOpenModal(product)} // Open modal here
              className="bg-white text-text font-medium py-2 px-4 rounded-md w-48 hover:reverse-button-gradient hover:text-white transition duration-300"
            >
              QUICK VIEW
            </button>
          </div>
        )}
      </div>

      {/* Product Name and Capacity */}
      <div className="p-4 bg-white h-full text-gray-800">
        <h3 className="content text-center">
          {product.name}
        </h3>
        <div className="text-center mt-2 content">
          {product.capacity ? (
            <span className="  block">
              {product.capacity}
            </span>
          ) : (
            <span className="  block"></span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCards;
