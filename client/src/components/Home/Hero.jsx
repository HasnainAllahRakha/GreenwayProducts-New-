import React, { useState, useEffect } from "react";
import Hero1 from "../../assets/Hero1.png";
import Hero2 from "../../assets/Hero2.png";

const Hero = () => {
	const [currentImage, setCurrentImage] = useState(Hero1); // Start with Hero1
	const [isImageVisible, setIsImageVisible] = useState(true); // State to control image visibility

	const switchImage = () => {
		setIsImageVisible(false); // Fade out current image
		setTimeout(() => {
			setCurrentImage((prevImage) => (prevImage === Hero1 ? Hero2 : Hero1));
			setIsImageVisible(true); // Fade in new image
		}, 500); // Match timeout duration with CSS transition duration
	};

	useEffect(() => {
		const interval = setInterval(switchImage, 3000); // Switch images every 3 seconds
		return () => clearInterval(interval); // Cleanup on unmount
	}, []); // Empty dependency array means this effect runs once on mount

	return (
		<div className="bg-sky-50 min-h-[calc(100vh-64px)] flex items-center justify-center p-4 mt-1">
			<div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center space-y-8 lg:space-y-0 lg:space-x-8">
				{/* Left side content */}
				<div className="lg:w-1/2 space-y-6">
					<h1 className="text-4xl md:text-5xl font-bold text-text leading-tight">
						BUY TOP QUALITY
						<br />
						CLEANING{" "}
						<span className="bg-primary focus-within:text-white px-2 my-3">
							PRODUCTS
						</span>
					</h1>
					<p className="text-text font-regular text-lg">
						Streamline Your Cleaning Routine With Our Organizational Products.
						From Bins To Baskets, Greenway Products Helps You Keep Your Cleaning
						Tools In Order.
					</p>
					<button className="bg-primary text-white font-medium py-3 px-6 rounded-md hover:bg-sky-500 transition duration-300">
						FREE QUOTE
					</button>
				</div>

				{/* Right side image */}
				<div className="lg:w-1/2 overflow-hidden">
					<img
						src={currentImage}
						alt="Cleaning Products"
						className={`rounded-3xl shadow-lg w-full h-[400px] object-cover transition-opacity duration-500 ease-in-out ${
							isImageVisible ? "opacity-100" : "opacity-0"
						}`}
					/>
				</div>
			</div>
		</div>
	);
};

export default Hero;
