import React, { useEffect, useState } from "react";
import ProductModal from "../Modals/ProductModal";
import { useNavigate } from "react-router-dom";

const PremiumCollection = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedProduct, setSelectedProduct] = useState(null);
	const [products, setProducts] = useState([]);
	const navigate = useNavigate();

	// Base URL for your backend API
	const BASE_URL = "http://localhost:5000"; // Update this if your backend runs on a different port or domain

	// Fetch products from the API
	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const response = await fetch("http://localhost:5000/api/v1/product");
				const data = await response.json();
				if (data.success) {
					setProducts(data.data); // Assuming data.data is an array of products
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
				<h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 text-gray-800">
					DISCOVER OUR PREMIUM COLLECTION
				</h2>
				<p className="text-center font-medium text-text mb-8 max-w-full sm:max-w-2xl md:max-w-3xl w-full mx-auto leading-relaxed sm:leading-snug h-auto sm:h-[100px] md:h-[121px] px-4">
					We Provide A Wide Range Of Cleaning Essentials.
					<br className="hidden sm:block" /> From Mops, Bins, And Baskets To
					Advanced Floor And Washroom
					<br className="hidden sm:block" /> Liquids, Our Products Are Crafted
					To Deliver Top-Notch Cleanliness
					<br className="hidden sm:block" /> With Ease And Efficiency.
				</p>

				<div className="flex justify-center">
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mx-auto">
						{products.map((product, index) => (
							<ProductCard
								key={index}
								product={product}
								handleOpenModal={handleOpenModal}
								navigate={navigate}
								baseUrl={BASE_URL} // Pass the base URL as a prop
							/>
						))}
					</div>
				</div>

				<div className="text-center mt-8">
					<button className="bg-sky-400 w-[320px] h-[60px] text-white font-medium rounded-md hover:bg-sky-500 transition duration-300">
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

	return (
		<div
			className={`bg-white rounded-lg overflow-hidden relative w-[350px] h-[380px] shadow-md transition-shadow duration-300 ${
				isHovered ? "shadow-lg" : "shadow-md"
			}`}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			<div className="flex items-center justify-center h-[300px] relative overflow-hidden">
				<img
					src={`${baseUrl}${product.images[0]}`} // Concatenate base URL with the image path
					alt={product.name}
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

export default PremiumCollection;
