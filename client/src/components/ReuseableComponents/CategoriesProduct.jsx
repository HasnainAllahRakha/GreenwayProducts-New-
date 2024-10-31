// PremiumCollection.js
import React, { useState, useEffect } from "react";
import ProductModal from "../Modals/ProductModal";
import { useNavigate } from "react-router-dom";
import { categoryBasedProduct, baseUrl,subCategoryBasedProduct } from "../../Urls";
import Loader from "./Loader";

const ProductCards = ({  categoryId, check  }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const navigate = useNavigate(); // Ensure useNavigate is called here
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // Loading state


  //fetch products base on category id
  const fetchProducts = async () => {
    setIsLoading(true); // Start loading
    try {
      console.log(`${baseUrl}${categoryBasedProduct}${categoryId}`);
      const response = await fetch(
        `${baseUrl}${categoryBasedProduct}${categoryId}`, // Fetch products based on the category Id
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
        `${baseUrl}${subCategoryBasedProduct}${categoryId}`, // Fetch products based on the category Id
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
      console.log(`${baseUrl}${subCategoryBasedProduct}${categoryId}`);
      console.log("The function was run yes it was ",json.data)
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
  const blogsPerPage = 5; // Number of blogs to display per page

  // Get current blogs for the page
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = products.slice(indexOfFirstBlog, indexOfLastBlog);

  // Calculate total pages
  const totalPages = Math.ceil(products.length / blogsPerPage);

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
    <div className="">
      <div className="flex justify-center items-center sm:py-4 py-2 bg-[#edf8ff] w-full p-0">
        <h2 className="sm:text-[46px] text-[23px] font-bold text-center text-gray-800">
          Products
        </h2>
      </div>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mx-auto">
            {isLoading ? (
              <Loader /> // Display Loader while fetching
            ) : products.length > 0 ? (
              products.map((product, index) => (
                <ProductCard
                  key={index}
                  product={product}
                  handleOpenModal={handleOpenModal}
                  navigate={navigate} // Pass navigate as a prop
                />
              ))
            ) : (
              <div className="text-center text-gray-600 text-lg col-span-3">
                No products found
              </div>
            )}
          </div>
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
          Showing Products {indexOfFirstBlog + 1} to{" "}
          {Math.min(indexOfLastBlog, products.length)} of {products.length}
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
      className="bg-white rounded-lg overflow-hidden relative w-[350px] h-[380px] transition-shadow duration-300"
      style={{
        boxShadow: isHovered
          ? "0 10px 15px rgba(0, 0, 0, 0.5)" // Black shadow when hovered
          : "0 4px 6px rgba(0, 0, 0, 0.5)", // Black shadow in normal state
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="flex items-center justify-center h-[300px] relative overflow-hidden">
        <img
          src={`${baseUrl}${product.images[0]}`}
          alt={product.name}
          className={`transition-transform duration-300 ${
            isHovered ? "scale-95" : "scale-100"
          } w-full h-full object-contain`}
        />
        {/* Overlay and Buttons on Hover */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
            <button
              onClick={() => {
                console.log("Navigating to /contactus");
                navigate("/contactus"); // Use navigate here
              }}
              className="bg-white text-text rounded-md font-medium py-2 px-4 mb-2 w-48 hover:bg-primary hover:text-white transition duration-300"
            >
              GET QUOTE
            </button>

            <button
              onClick={() => handleOpenModal(product)} // Open modal here
              className="bg-white text-text font-medium py-2 px-4 rounded-md w-48 hover:bg-primary hover:text-white transition duration-300"
            >
              QUICK VIEW
            </button>
          </div>
        )}
      </div>

      {/* Product Name and Capacity */}
      <div className="p-4">
        <h3 className="text-sm font-medium text-text text-center">
          {product.name}
        </h3>
        <div className="text-center mt-2">
          {product.capacity ? (
            <span className="text-sm font-regular text-text block">
              {product.capacity}
            </span>
          ) : (
            <span className="text-sm font-regular text-text block"></span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCards;
