import React, { useState } from "react";
import PC1 from "../../assets/PC1.png";
import PC2 from "../../assets/PC2.png";
import PC3 from "../../assets/PC3.png";
import PC4 from "../../assets/PC4.png";

const PremiumCollection = () => {
	const products = [
		{
			name: "Mop Bucket With Wringer (30 Liters)",
			image: PC1,
		},
		{
			name: "Bucket Trolley Plastic Double Professional (30 Liters)",
			image: PC2,
		},
		{
			name: "Spray Bottle (600ML)",
			image: PC3,
		},
		{
			name: "Spanish Bucket (6 Liters)",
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

	return (
		<div className="bg-sky-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-7xl mx-auto">
				<h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
					DISCOVER OUR PREMIUM COLLECTION
				</h2>
				<p className="text-center h-[121px] font-medium text-text mb-8 max-w-3xl w-[690px] mx-auto">
					We Provide A Wide Range Of Cleaning Essentials. From Mops, Bins, And
					Baskets To Advanced Floor And Washroom Liquids, Our Products Are
					Crafted To Deliver Top-Notch Cleanliness With Ease And Efficiency.
				</p>

				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
					{products.map((product, index) => (
						<ProductCard key={index} product={product} />
					))}
				</div>

				<div className="text-center mt-8">
					<button className="bg-sky-400 text-white font-semibold py-2 px-6 rounded-md hover:bg-sky-500 transition duration-300">
						SEE ALL PRODUCTS
					</button>
				</div>
			</div>
		</div>
	);
};

const ProductCard = ({ product }) => {
	const [isHovered, setIsHovered] = useState(false);

	return (
		<div
			className="bg-white rounded-lg shadow-md overflow-hidden relative"
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
		>
			{/* Image Container */}
			<div className="w-[381] h-[483px] relative overflow-hidden">
				<img
					src={product.image}
					alt={product.name}
					className={`w-full h-full object-contain transition-transform duration-300 ${
						isHovered ? "scale-90" : "scale-100" // Scale down on hover
					}`}
				/>

				{/* Overlay and Buttons on Hover */}
				{isHovered && (
					<div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
						<button className="bg-white text-text rounded-md font-semibold py-2 px-4 mb-2 w-48 hover:bg-primary hover:text-white transition duration-300">
							GET QUOTE
						</button>
						<button className="bg-white text-text font-semibold py-2 px-4 rounded-md w-48 hover:bg-primary hover:text-white transition duration-300">
							QUICK VIEW
						</button>
					</div>
				)}
			</div>

			{/* Product Name */}
			<div className="p-4">
				<h3 className="text-sm font-medium text-text text-center">
					{product.name}
				</h3>
			</div>
		</div>
	);
};

export default PremiumCollection;
