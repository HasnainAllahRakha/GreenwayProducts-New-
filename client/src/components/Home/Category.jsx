import React, { useState, useEffect, useMemo } from "react";
import absImage from "../../assets/abs.jfif";
import cdeImage from "../../assets/cde.jpeg";

export function Category() {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [itemsPerPage, setItemsPerPage] = useState(4); // Default to 4 items per page

	const items = [
		{
			img: absImage,
			alt: "Mops",
			title: "Mops",
		},
		{
			img: cdeImage,
			alt: "Wingers Mop Buckets",
			title: "Wingers Mop Buckets",
		},
		{
			img: cdeImage,
			alt: "Wingers Mop Buckets",
			title: "Wingers Mop Buckets",
		},
		{
			img: absImage,
			alt: "Cleaning Cloths",
			title: "Cleaning Cloths",
		},
		{
			img: absImage,
			alt: "Detergents",
			title: "Detergents",
		},
		{
			img: cdeImage,
			alt: "Brooms",
			title: "Brooms",
		},
	];

	// Function to dynamically set itemsPerPage based on screen width
	const updateItemsPerPage = () => {
		if (window.innerWidth <= 640) {
			setItemsPerPage(1); // Small screens, show 1 item
		} else if (window.innerWidth <= 1024) {
			setItemsPerPage(2); // Medium screens, show 2 items
		} else if (window.innerWidth <= 1280) {
			setItemsPerPage(4); // Large screens, show 4 items
		} else {
			setItemsPerPage(4); // Extra-large screens, show 4 items
		}
	};

	// Listen to window resize events to update itemsPerPage
	useEffect(() => {
		updateItemsPerPage(); // Update on initial render
		window.addEventListener("resize", updateItemsPerPage);

		// Cleanup listener on unmount
		return () => window.removeEventListener("resize", updateItemsPerPage);
	}, []);

	const moveLeft = () => {
		setCurrentIndex(
			(prevIndex) => (prevIndex - itemsPerPage + items.length) % items.length
		);
	};

	const moveRight = () => {
		setCurrentIndex((prevIndex) => (prevIndex + itemsPerPage) % items.length);
	};

	// Memoized items to prevent unnecessary recalculations
	const visibleItems = useMemo(
		() => items.slice(currentIndex, currentIndex + itemsPerPage),
		[currentIndex, itemsPerPage]
	);

	return (
		<div className="text-center">
			<h2 className="text-2xl font-bold mb-6">Our Categories</h2>
			<div className="relative">
				{/* Left Arrow */}
				<button
					className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-primary text-white rounded-full p-4 hover:bg-sky-500 transition-transform hover:scale-110"
					onClick={moveLeft}
				>
					&#10094;
				</button>

				{/* Carousel Grid */}
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 max-w-6xl mx-auto">
					{/* Display the visible items */}
					{visibleItems.map((item, index) => (
						<div key={index} className="flex flex-col items-center">
							<img
								src={item.img}
								alt={item.alt}
								className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-primary object-cover"
							/>
							<h3 className="mt-4 text-lg font-medium">{item.title}</h3>
						</div>
					))}
				</div>

				{/* Right Arrow */}
				<button
					className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-primary text-white rounded-full p-4 hover:bg-sky-500 transition-transform hover:scale-110"
					onClick={moveRight}
				>
					&#10095;
				</button>
			</div>
		</div>
	);
}

export default Category;
