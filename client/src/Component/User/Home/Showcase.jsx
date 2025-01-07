import React from "react";
import ShowcasePng from "/User/Home/Showcase/Showcase.png";
import { Link } from "react-router-dom";

const Showcase = () => {
	return (
		<div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
			<div className="max-w-7xl mx-auto">
				<div className="flex flex-col md:flex-row items-center justify-between">
					{/* Product Image */}
					<div className="w-full md:w-1/2 mb-8 md:mb-0 flex justify-center">
						<img
							src={ShowcasePng}
							alt="Greenway Cleaning Cart"
							className="w-3/4 h-auto max-w-xs object-contain"
						/>
					</div>

					{/* Product Description */}
					<div className="w-full md:w-1/2 md:pl-12">
						<h2 className="text-4xl  font-regular mb-2">EXPLORE</h2>
						<h1 className="text-4xl font-bold mb-6">
							GREENWAY{" "}
							<span className="bg-primary font-bold text-white px-2 inline-block">
								PRODUCTS
							</span>
						</h1>
						<p className="text-text text-justify font-regular mb-8 leading-relaxed sm:text-[20px]">
							At Greenway Products, we offer a comprehensive selection of house
							cleaning items. Whether you need mops, bins, baskets, or
							specialized floor and washroom liquids, our products are designed
							to meet all your cleaning needs efficiently and effectively.
						</p>

						<Link to="/contactus">
							<button className="bg-primary text-white font-medium py-3 px-6 rounded-md hover:bg-sky-500 transition duration-300">
								FREE QUOTE
							</button>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Showcase;
