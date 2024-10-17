import React from "react";
import PM1 from "../../assets/PM1.png";

const ProductModal = ({ isOpen, onClose }) => {
	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
			<div className="bg-white rounded-lg shadow-xl max-w-4xl w-full overflow-hidden">
				<div className="flex flex-col md:flex-row">
					{/* Image Section */}
					<div className="md:w-1/2 p-6 flex items-center justify-center bg-gray-100">
						<img
							src={PM1}
							alt="Mop Bucket With Winger"
							className="max-w-full h-auto object-contain"
						/>
					</div>

					{/* Content Section */}
					<div className="md:w-1/2 p-6 flex flex-col justify-between">
						<div>
							<h2 className="text-2xl font-bold mb-4">
								Mop Bucket With Winger (30 Liters)
							</h2>
							<p className="text-gray-600 mb-4">
								At Greenway Products, We Offer A Comprehensive Selection Of
								House Cleaning Items. Whether You Need Mops, Bins, Baskets, Or
								Specialized Cleaning Tools, We Have You Covered.
							</p>
						</div>

						<div className="mt-4">
							<button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition duration-300 w-full mb-4">
								GET QUOTE
							</button>
							<a
								href="#"
								className="text-blue-500 hover:underline flex items-center justify-center"
							>
								View Full Details
								<svg
									className="w-4 h-4 ml-1"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M9 5l7 7-7 7"
									/>
								</svg>
							</a>
						</div>
					</div>
				</div>

				{/* Close Button */}
				<button
					onClick={onClose}
					className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
				>
					<svg
						className="w-6 h-6"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							strokeLinecap="round"
							strokeLinejoin="round"
							strokeWidth={2}
							d="M6 18L18 6M6 6l12 12"
						/>
					</svg>
				</button>
			</div>
		</div>
	);
};

export default ProductModal;
