import React, { useState, useEffect, useMemo } from "react";
import absImage from "../../assets/abs.jfif";
import cdeImage from "../../assets/cde.jpeg";

export function Category() {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [itemsPerPage, setItemsPerPage] = useState(4);

	const items = [
		{ img: absImage, alt: "Mops", title: "Mops" },
		{ img: cdeImage, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
		{ img: cdeImage, alt: "Brooms", title: "Brooms" },
		{ img: absImage, alt: "Cleaning Cloths", title: "Cleaning Cloths" },
		{ img: absImage, alt: "Detergents", title: "Detergents" },
	];

	const updateItemsPerPage = () => {
		if (window.innerWidth <= 640) setItemsPerPage(1);
		else if (window.innerWidth <= 1024) setItemsPerPage(2);
		else setItemsPerPage(4);
	};

	useEffect(() => {
		updateItemsPerPage();
		window.addEventListener("resize", updateItemsPerPage);
		return () => window.removeEventListener("resize", updateItemsPerPage);
	}, []);

	const moveLeft = () => {
		setCurrentIndex((prevIndex) => {
			// Loop back to the end when going left
			return (prevIndex - itemsPerPage + items.length) % items.length;
		});
	};

	const moveRight = () => {
		setCurrentIndex((prevIndex) => {
			// Loop back to the start when going right
			return (prevIndex + itemsPerPage) % items.length;
		});
	};

	const visibleItems = useMemo(() => {
		const startIndex = currentIndex % items.length; // Ensure starting index is valid
		return items
			.slice(startIndex)
			.concat(items.slice(0, startIndex))
			.slice(0, itemsPerPage);
	}, [currentIndex, itemsPerPage]);

	return (
		<div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
			<h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
				Our Categories
			</h2>
			<div className="relative flex items-center justify-center">
				{/* Left Arrow */}
				<button
					onClick={moveLeft}
					className="absolute left-0 bg-primary w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary transition duration-300 text-white"
					style={{ top: "50%", transform: "translateY(-50%)" }}
				>
					❮
				</button>

				{/* Carousel Grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 px-8 sm:px-12 md:px-16 lg:px-20 justify-center">
					{visibleItems.map((item, index) => (
						<div
							key={`${currentIndex}-${index}`}
							className="flex flex-col items-center pt-6 transition-all duration-500 ease-out"
						>
							<img
								src={item.img}
								alt={item.alt}
								className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-2 border-blue-500 object-cover"
							/>
							<h3 className="mt-4 sm:mt-7 text-base sm:text-lg font-medium">
								{item.title}
							</h3>
						</div>
					))}
				</div>
				{/* Right Arrow */}
				<button
					onClick={moveRight}
					className="absolute right-0 bg-primary w-12 h-12 flex items-center justify-center rounded-full hover:bg-primary transition duration-300 text-white"
					style={{ top: "50%", transform: "translateY(-50%)" }}
				>
					❯
				</button>
			</div>
		</div>
	);
}

export default Category;
