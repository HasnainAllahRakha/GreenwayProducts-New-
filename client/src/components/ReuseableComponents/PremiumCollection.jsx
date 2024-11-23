import React, { useEffect, useState } from "react";
import config from "../../config/config";
import ProductModal from "../Modals/ProductModal";
import { useNavigate } from "react-router-dom";
import noimage from "../../assets/noimage.png";
import { productsUrl } from "../../Urls";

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
    <div className="bg-sky-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 text-text">
          DISCOVER OUR PREMIUM COLLECTION
        </h2>
        <p className="text-center font-regular text-text mb-8 max-w-full sm:max-w-2xl md:max-w-3xl w-full mx-auto leading-relaxed sm:leading-snug h-auto sm:h-[100px] md:h-[121px] px-4">
          We provide a wide range of cleaning essentials. From mops, bins, and
          baskets to advanced floor and washroom liquids, our products are
          crafted to deliver top-notch cleanliness with ease and efficiency.
        </p>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mx-auto">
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
    return `${baseUrl}${product.images[0]}`;
  };

  // Reset image error state when product changes
  useEffect(() => {
    setImageError(false);
  }, [product]);

  return (
    <div
    className="relative transition-shadow duration-300"
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
  >
    {/* Shadow area */}
    <div
      className={`absolute inset-0 rounded-lg bg-transparent ${
        isHovered ? "shadow-xl" : "shadow-md"
      }`}
      style={{ zIndex: -1 }}
    ></div>
  
    {/* Card Content */}
    <div
      className={`bg-white rounded-lg overflow-hidden transition-transform duration-300 ${
        isHovered ? "shadow-lg" : "shadow-md"
      }`}
    >
      <div className="flex items-center justify-center sm:h-[300px] h-[250px] relative overflow-hidden">
        <img
          src={getImageSource()}
          alt={product.name || "Product Image"}
          onError={(e) => setImageError(true)}
          className={`transition-transform duration-300 ${
            isHovered ? "scale-95" : "scale-100"
          } w-full h-full object-contain`}
        />
        {isHovered && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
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
    </div>


      <div className="p-4">
        <h3 className="text-sm font-medium text-text text-center">
          {product.name || "Untitled Product"}
        </h3>
        <div className="text-center mt-2">
          {product.capacity && (
            <span className="text-sm font-regular text-text block">
              {product.capacity}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default PremiumCollection;
