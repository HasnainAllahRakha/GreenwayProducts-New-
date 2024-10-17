import React from "react";

const ProductModal = ({ isOpen, onClose, product }) => {
	if (!isOpen || !product) return null;

	// Function to handle clicks outside the modal
	const handleOverlayClick = (e) => {
		if (e.target === e.currentTarget) {
			onClose(); // Close the modal when clicking on the overlay
		}
	};

	return (
		<div
			className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
			onClick={handleOverlayClick} // Attach click event handler to overlay
		>
			<div className="bg-white rounded-lg shadow-xl max-w-4xl w-full overflow-hidden">
				<div className="flex flex-col md:flex-row">
					{/* Image Section */}
					<div className="md:w-1/2 p-6 flex items-center justify-center bg-gray-100">
						<img
							src={product.image} // Show the selected product image
							alt={product.name}
							className="max-w-full h-auto object-contain"
						/>
					</div>

					{/* Content Section */}
					<div className="md:w-1/2 p-6 flex flex-col justify-between">
						<div>
							<h2 className="text-2xl font-bold mb-4">
								{product.name} {/* Show the selected product name */}
							</h2>
							{product.capacity && (
								<p className="text-gray-600 mb-4">
									Capacity: {product.capacity}{" "}
									{/* Show capacity if available */}
								</p>
							)}
							<p className="text-gray-600 mb-4">
								At Greenway Products, We Offer A Comprehensive Selection Of
								House Cleaning Items. Whether You Need Mops, Bins, Baskets, Or
								Specialized Cleaning Tools, We Have You Covered.
							</p>
						</div>

						<div className="mt-4">
							<button className="bg-primary text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-300 w-full mb-4">
								GET QUOTE
							</button>
							<a
								href="#"
								className="text-primary hover:underline flex items-center justify-center"
							>
								View Full Details
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProductModal;
