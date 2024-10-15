import React, { useState, useEffect, useMemo } from "react";
import absImage from "../../assets/abs.jfif";
import cdeImage from "../../assets/cde.jpeg";

export function Category() {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [itemsPerPage, setItemsPerPage] = useState(4);

	const items = [
		{ img: absImage, alt: "Mops", title: "Mops" },
		{ img: cdeImage, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
		{ img: cdeImage, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
		{ img: absImage, alt: "Cleaning Cloths", title: "Cleaning Cloths" },
		{ img: absImage, alt: "Detergents", title: "Detergents" },
		{ img: cdeImage, alt: "Brooms", title: "Brooms" },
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
		setCurrentIndex(
			(prevIndex) => (prevIndex - itemsPerPage + items.length) % items.length
		);
	};

	const moveRight = () => {
		setCurrentIndex((prevIndex) => (prevIndex + itemsPerPage) % items.length);
	};

	const visibleItems = useMemo(
		() => items.slice(currentIndex, currentIndex + itemsPerPage),
		[currentIndex, itemsPerPage]
	);

	return (
		<div className="text-center mt-12 w-full">
			<h2 className="text-2xl font-bold mb-6">Our Categories</h2>
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
				<div className="flex items-center justify-center">
					{/* Left Arrow */}
					<button
						className="absolute left-0 top-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-2 sm:p-4 hover:bg-sky-500 transition-transform hover:scale-110 z-10"
						onClick={moveLeft}
					>
						&#10094;
					</button>

					{/* Carousel Grid */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center items-center w-full">
						{visibleItems.map((item, index) => (
							<div key={index} className="flex flex-col items-center">
								<img
									src={item.img}
									alt={item.alt}
									className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full border-4 border-primary object-cover"
								/>
								<h3 className="mt-4 sm:mt-7 text-base sm:text-lg font-medium">
									{item.title}
								</h3>
							</div>
						))}
					</div>

					{/* Right Arrow */}
					<button
						className="absolute right-0 top-1/2 -translate-y-1/2 bg-primary text-white rounded-full p-2 sm:p-4 hover:bg-sky-500 transition-transform hover:scale-110 z-10"
						onClick={moveRight}
					>
						&#10095;
					</button>
				</div>
			</div>
		</div>
	);
}

export default Category;
