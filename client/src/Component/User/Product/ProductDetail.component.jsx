import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

//Common Components
import Loader from "../Common/Loader";
import config from "../../../Config/config";
import noImage from "/Common/noimage.png";

//Modals
import QuoteModal from "../Common/Modals/QuoteModel";

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProduct = async () => {
    setLoading(true); // Start the loader
    try {
      const response = await fetch(`${config.baseUrl}/api/v1/product/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json(); // Parse the response as JSON
      setProduct(json.data); // Assuming the response contains a single product object
    } catch (error) {
      console.error("Failed to fetch product:", error); // Log the error
    } finally {
      setLoading(false); // Stop the loader
    }
  };

  useEffect(() => {
    fetchProduct(); // Fetch the product when the component mounts
  }, [id]); // Re-fetch the product when the `id` changes

  if (loading || !product) {
    return <Loader />;
  }

  return (
    <div className="">
      <div className="flex flex-col  w-full child_container justify-between space-y-20">
        <nav className="minicontent  ">
          <ol className="list-none p-0 hidden md:inline-flex">
            <li className="flex items-center">
              <a className="text-gray-500">
                <Link to="/" className="hover:text-gray-800">
                  Home
                </Link>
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
              <a className="text-gray-500">
                <Link to="/products" className="hover:text-gray-800">
                  Products
                </Link>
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
              <button
                className="text-gray-500"
                onClick={() => {
                  navigate(`/categoryShow/${product.category.name}`, {
                    state: { categoryData: product.category }, // Pass all data here
                  });
                }}
              >
                {product.category.name}
              </button>

              <svg
                className="fill-current w-3 h-3 mx-3"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 320 512"
              >
                <path d="M285.476 272.971L91.132 467.314c-9.373 9.373-24.569 9.373-33.941 0l-22.667-22.667c-9.357-9.357-9.375-24.522-.04-33.901L188.505 256 34.484 101.255c-9.335-9.379-9.317-24.544.04-33.901l22.667-22.667c9.373-9.373 24.569-9.373 33.941 0L285.475 239.03c9.373 9.372 9.373 24.568.001 33.941z" />
              </svg>
            </li>
            <li>
              <span className="text-gray-900 text-wrap">{product.name}</span>
            </li>
          </ol>
        </nav>
        <div className="flex flex-col md:flex-row gap-24 ">
          {/* Three small images */}
          <div className=" flex flex-col-reverse lg:flex-row w-full lg:w-1/2 space-y-6 lg:space-y-0 gap-24">
            <div className="hidden md:flex flex-col md:flex-row w-full lg:w-1/5">
              {product.images.map((img, index) => (
                <div key={index} onClick={() => setSelectedImage(index)}>
                  <img
                    src={`${img}`}
                    alt={`Product Image ${index + 1}`}
                    className={`object-contain sm:max-w-[100px] h-auto mx-auto cursor-pointer border-[3px] rounded-md p-2 ${
                      selectedImage === index ? "border-gray-800" : "opacity:50"
                    }`}
                    onError={(e) => {
                      e.target.src = noImage; // Replace with fallback image if original image fails
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Large image */}
            <div className="w-full  flex items-center justify-center border-gray-800/50 border-2 rounded-md">
              <img
                src={`${product?.images[selectedImage]}`}
                alt="Image"
                className="w-96 h-auto   object-contain"
                onError={(e) => {
                  e.target.src = noImage; // Fallback image when the main image fails to load
                }}
              />
            </div>
          </div>

          {/* Product information */}
          <div className="w-full lg:w-3/5 space-y-24  ">
            {" "}
            {/* Adjust width here */}
            <div className="space-y-6">
            <h1 className="subheading1  font-black text-justify">{product.name}</h1>
            <p className="content text-justify">
              {product.description
                .toLowerCase()
                .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
            </p>
            </div>
            <button
              className="button-gradient uppercase text-white  button buttontext px-8 rounded-lg hover:reverse-button-gradient transition duration-300"
              onClick={() => setIsModalOpen(true)}
            >
              Get Quote
            </button>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto child_container">
        <table className="min-w-full bg-white border border-gray-300 ">
          <tbody className="bg-white divide-y divide-gray-200">
            <tr className="bg-gray-800 border border-gray-300 text-white">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Product Code
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.productCode}
              </td>
            </tr>
            <tr className="border border-gray-300">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Brand
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.brand
                  .toLowerCase()
                  .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
              </td>
            </tr>
            <tr className="border border-gray-300 bg-gray-800 text-white">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Material
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.material
                  .toLowerCase()
                  .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
              </td>
            </tr>
            <tr className="border border-gray-300">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Package Quantity
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.packageQuantity}
              </td>
            </tr>
            <tr className="border border-gray-300 bg-gray-800 text-white">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Dimension
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.dimension
                  .toLowerCase()
                  .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
              </td>
            </tr>
            <tr className="border border-gray-300">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Special Feature
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.specialFeature
                  .toLowerCase()
                  .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
              </td>
            </tr>
            <tr className=" border border-gray-300 bg-gray-800 text-white">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Recommended Surface
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.recommendedSurface
                  .toLowerCase()
                  .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
              </td>
            </tr>
            <tr className="border border-gray-300">
              <td className="px-6 py-4 whitespace-normal font-semibold break-words subheading3 border border-gray-300">
                Recommended Usage
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                {product.recommendedUsage
                  .toLowerCase()
                  .replace(/(^\w|\.\s*\w)/g, (char) => char.toUpperCase())}
              </td>
            </tr>
            <tr className="bg-gray-800 border border-gray-300 text-white">
              <td className="px-6 py-4 whitespace-normal  font-semibold break-words subheading3 border border-gray-300">
                Colors
              </td>
              <td className="px-6 py-4 whitespace-normal break-words  content border border-gray-300">
                <div className="flex space-x-2">
                  {/* Parse colors and render each color as a circle */}
                  {product.colors &&
                    JSON.parse(product.colors[0]).map((color) => (
                      <div
                        key={color.id}
                        title={color.name}
                        className="w-6 h-6 rounded-full"
                        style={{ backgroundColor: color.hex }}
                      ></div>
                    ))}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      {isModalOpen && (
        <QuoteModal setIsModalOpen={setIsModalOpen} product={product} />
      )}
    </div>
  );
};

export default ProductDetail;
