import React, { useEffect, useState } from "react";
import config from "../../../Config/config";
import ProductModal from "./Modals/ProductModal";
import { useNavigate } from "react-router-dom";
import noimage from "/Common/noimage.png";
import { productsUrl } from "../../../Urls";

const PremiumCollection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(productsUrl);
        const data = await response.json();
        if (data.success) {
          setProducts(data.data);
        } else {
          console.error("Failed to fetch products:", data.message);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="bg-background isolate_container">
      <div className="space-y-6">
        {/* <h2 className="text-center heading">
					DISCOVER OUR PREMIUM COLLECTION
				</h2>
				<p className="text-center content font-regular max-w-full sm:max-w-2xl md:max-w-3xl w-full mx-auto h-auto sm:h-[100px] md:h-[121px]">
					We provide a wide range of cleaning essentials. From mops, bins, and
					baskets to advanced floor and washroom liquids, our products are
					crafted to deliver top-notch cleanliness with ease and efficiency.
				</p> */}

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-7">
            {products.slice(0, 6).map((product, index) => (
              <ProductCard
                key={index}
                product={product}
                handleOpenModal={handleOpenModal}
                navigate={navigate}
                baseUrl={config.baseUrl}
              />
            ))}
          </div>
        </div>
        <div className="flex justify-center">
          <button
            onClick={() => navigate("/products")}
            className="button-gradient text-white py-2 px-6 rounded h-[45px] w-auto buttontext mt-8"
          >
            SEE ALL PRODUCTS
          </button>
        </div>

        <ProductModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          product={selectedProduct}
        />
      </div>
    </div>
  );
};

const ProductCard = ({ product, handleOpenModal, navigate, baseUrl }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Function to get the image source with proper fallback handling
  const getImageSource = () => {
    if (imageError || !product.images || product.images.length === 0) {
      return noimage;
    }
    return `${product.images[0]}`;
  };

  // Reset image error state when product changes
  useEffect(() => {
    setImageError(false);
  }, [product]);

  return (
    <div
      className={`bg-[#d9d9d9] overflow-hidden shadow-md transition-shadow duration-300 ${
        isHovered ? "shadow-lg" : "shadow-md"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-center sm:h-[300px] h-[250px] relative overflow-hidden">
        {/* Product Image */}
        <img
          src={getImageSource()}
          alt={product.name || "Product Image"}
          onError={() => setImageError(true)}
          className={`transition-transform duration-300 ${
            isHovered ? "scale-95" : "scale-100"
          } w-full h-full object-contain`}
        />
        {/* Overlay Image */}
        <img
          src="/User/Home/PremiumCollection/bg.svg"
          alt="Overlay Effect"
          className="absolute bottom-0 left-0 w-full object-contain z-10 pointer-events-none"
        />
        {/* Hover Effect */}
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center shadow-2xl shadow-black z-20">
            <button
              onClick={() => navigate("/contactus")}
              className="bg-white text-text rounded-md font-medium py-2 px-4 mb-2 w-48 hover:bg-primary hover:text-white transition duration-300"
            >
              GET QUOTE
            </button>
            <button
              onClick={() => handleOpenModal(product)}
              className="bg-white text-text font-medium py-2 px-4 rounded-md w-48 hover:bg-primary hover:text-white transition duration-300"
            >
              QUICK VIEW
            </button>
          </div>
        )}
      </div>
      <div
        className={`content pl-2 pr-2 pb-2 bg-white text-text ${
          isHovered ? "shadow-inner-top" : ""
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h3 className="text-[16px] text-start">
          {product.name || "Untitled Product"}
        </h3>
        <div className="text-center">
          {product.capacity && (
            <span className="text-text">{product.capacity}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremiumCollection;
