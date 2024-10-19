import React, { useState, useEffect } from "react";
import chemicals from "../../../assets/chemicals.png";
import PC1 from "../../../assets/PC1.png";
import QuoteModal from "../../ReuseableComponents/QuoteModel";
import { useParams } from "react-router-dom";


const PhotosTables = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  // const images = [chemicals, chemicals, PC1];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [product, setProduct] = useState(null);
  let baseUrl ="http://localhost:5000"

  const fetchProduct = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/product/${id}`,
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

      const json = await response.json(); // Parse the response as JSON
      console.log("Here's the product you requested:", json.data); // Log the fetched data
      setProduct(json.data); // Assuming the response contains a single product object
    } catch (error) {
      console.error("Failed to fetch product:", error); // Log the error
    }
  };

  useEffect(() => {
    fetchProduct(); // Fetch the product when the component mounts
  }, []); // Re-fetch the product when the `id` changes

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-8 py-8">
      <nav className="text-sm mb-8">
        <ol className="list-none p-0 inline-flex">
          <li className="flex items-center">
            <a href="#" className="text-gray-500">
              Home
            </a>
            <svg
              className="fill-current w-3 h-3 mx-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
            >
              <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
            </svg>
          </li>
          <li className="flex items-center">
            <a href="#" className="text-gray-500">
              Products
            </a>
            <svg
              className="fill-current w-3 h-3 mx-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
            >
              <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
            </svg>
          </li>
          <li className="flex items-center">
            <a href="#" className="text-gray-500">
              Mops
            </a>
            <svg
              className="fill-current w-3 h-3 mx-3"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 320 512"
            >
              <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
            </svg>
          </li>
          <li>
            <span className="text-gray-900">
            {product.name}
            </span>
          </li>
        </ol>
      </nav>
      <div className="flex flex-col lg:flex-row max-w-7xl mx-auto py-8 mb-24">
        {/* Three small images */}
        <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4 lg:mr-4 mb-4 lg:mb-0 px-4">
          {product.images.map((img, index) => (
            <div
              key={index}
              className={`cursor-pointer border-2 ${
                selectedImage === index ? "border-blue-500" : "border-primary"
              }`}
              onClick={() => setSelectedImage(index)}
            >
              <img
                src={`${baseUrl}${img}`}
                alt={`Mop Bucket ${index + 1}`}
                className="object-contain sm:max-w-[100px] h-auto mx-auto max-w-[50px]" // Adjust size here
              />
            </div>
          ))}
        </div>

        {/* Large image */}
        <div className="flex-grow mb-6 lg:mb-0">
          <div className="border-2 border-primary rounded-md p-2">
            <img
              src={`${baseUrl}${product?.images[selectedImage]}`}
              alt="Mop Bucket"
              className="w-full h-[400px] object-contain" // Adjust size here
            />
          </div>
        </div>

        {/* Product information */}
        <div className="lg:pl-8 w-full lg:w-2/5">
          {" "}
          {/* Adjust width here */}
          <h1 className="text-[24px] font-medium py-10">
            Mop Bucket With Winger (30 Liters)
          </h1>
          <p className="mb-6 text-[18px] leading-8 capitalize font-light">
          {product.description}
          </p>
          <button
            className="bg-primary text-white font-medium py-3 px-8 rounded-lg hover:bg-blue-600 transition duration-300 sm:text-[23px] text-[15px]"
            onClick={() => setIsModalOpen(true)}
          >
            FREE QUOTE
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300">
          <tbody className="bg-white divide-y divide-gray-200">
            <tr className="bg-primary border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Brand
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                Greenway Mini Mop Set 200gm
              </td>
            </tr>
            <tr className="bg-[#edf8ff] border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Material
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                PY Yarn
              </td>
            </tr>
            <tr className="bg-primary border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Recommended Uses For Product
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                Reusable and eco-friendly, effective dust and debris removal,
                durable Cleaning Method Dry or damp use
              </td>
            </tr>
            <tr className="bg-[#edf8ff] border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Surface Recommendation
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                Including Kitchen, Bathroom, Garage, And Outdoors
              </td>
            </tr>
            <tr className="bg-primary border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Color
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                Green, Blue, White, Red
              </td>
            </tr>
            <tr className="bg-[#edf8ff] border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Special Feature
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                Durable
              </td>
            </tr>
            <tr className="bg-primary border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Washable
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                Yes
              </td>
            </tr>
            <tr className="bg-[#edf8ff] border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Item Package Quantity
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                1
              </td>
            </tr>
            <tr className="bg-primary border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Product Dimensions
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                200gm
              </td>
            </tr>
            <tr className="bg-[#edf8ff] border border-gray-300">
              <td className="px-6 py-4 whitespace-normal break-words text-sm font-medium border border-gray-300">
                Product Code
              </td>
              <td className="px-6 py-4 whitespace-normal break-words text-sm border border-gray-300">
                2.11235E+12
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {isModalOpen && <QuoteModal setIsModalOpen={setIsModalOpen} />}
    </div>
  );
};

export default PhotosTables;
