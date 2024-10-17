// PremiumCollection.js
import React, { useState } from "react";
import PC1 from "../../assets/PC1.png";
import PC2 from "../../assets/PC2.png";
import PC3 from "../../assets/PC3.png";
import PC4 from "../../assets/PC4.png";
import ProductModal from "../Modals/ProductModal";
import { useNavigate } from "react-router-dom";

const PremiumCollection = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedProduct, setSelectedProduct] = useState(null);
	const navigate = useNavigate(); // Ensure useNavigate is called here

	const products = [
		{
			name: "Mop Bucket With Wringer",
			capacity: "30 Liters",
			image: PC1,
		},
		{
			name: "Bucket Trolley Plastic Double Professional",
			capacity: "30 Liters",
			image: PC2,
		},
		{
			name: "Spray Bottle",
			capacity: "600ML",
			image: PC3,
		},
		{
			name: "Spanish Bucket",
			capacity: "6 Liters",
			image: PC4,
		},
		{
			name: "Caution Sign",
			image: PC4,
		},
		{
			name: "Wringer Mop Buckets",
			image: PC1,
		},
	];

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
								navigate={navigate} // Pass navigate as a prop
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

const ProductCard = ({ product, handleOpenModal, navigate }) => {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div
			className={`bg-white rounded-lg overflow-hidden relative w-[350px] h-[380px] shadow-md transition-shadow duration-300 ${
				isHovered ? "shadow-lg" : "shadow-md"
			}`}
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Image Container */}
			<div className="flex items-center justify-center h-[300px] relative overflow-hidden">
				<img
					src={product.image}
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

export default PremiumCollection;
