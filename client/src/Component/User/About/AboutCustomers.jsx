import React, { useState, useEffect } from "react";
import { AboutCustomersUrl } from "../../../Urls";
import Loader from "../../../Component/User/Common/Loader";
import config from "../../../Config/config";

const AboutCustomers = () => {
	const [currentIndex, setCurrentIndex] = useState(0);
	const [cardsToShow, setCardsToShow] = useState(3);
	const [loading, setLoading] = useState(true);
	const [logos, setLogos] = useState([]);

	const fetchAboutCustomers = async () => {
		try {
			const response = await fetch(`${config.baseUrl}${AboutCustomersUrl}`, {
				method: "GET",
				headers: {
					"Content-Type": "application/json",
				},
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const json = await response.json();
			setLogos(json.data);
			setLoading(false);
		} catch (error) {
			console.error("Failed to fetch potential Customers:", error);
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchAboutCustomers();
		const handleResize = () => {
			if (window.innerWidth < 768) {
				setCardsToShow(1); // Show 1 card on small screens (mobile)
			} else if (window.innerWidth < 1024) {
				setCardsToShow(2); // Show 2 cards on medium screens (tablets)
			} else {
				setCardsToShow(3); // Show 3 cards on large screens (desktop)
			}
		};

		window.addEventListener("resize", handleResize);
		handleResize();

		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const handlePrev = () => {
		setCurrentIndex((prevIndex) => {
			const newIndex =
				prevIndex === 0 ? logos.length - cardsToShow : prevIndex - 1;
			return newIndex < 0 ? logos.length + newIndex : newIndex;
		});
	};

	const handleNext = () => {
		setCurrentIndex((prevIndex) => {
			const newIndex = (prevIndex + 1) % logos.length;
			return newIndex > logos.length - cardsToShow ? 0 : newIndex;
		});
	};

	return (
		<div className="isolate_container space-y-6">
			<h2 className="text-center heading font-black">
				TRUSTED BY PROFESSIONALS
			</h2>

			{loading ? (
				<Loader />
			) : (
				

					<div className="w-full flex  justify-evenly items-center gap-6 lg:gap-14">
					<button
						onClick={handlePrev}
						className=" button-gradient hover:reverse-button-gradient font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12"
					>
						❮
					</button>
						{logos
							.slice(currentIndex, currentIndex + cardsToShow)
							.map((logo) => (
								<div
									key={logo.id}
									className="w-60 h-44 bg-white rounded shadow-xl p-4 flex items-center justify-center"
									style={{
										marginTop: "10px",
										boxShadow: "0 4px 10px rgba(0, 0, 0, 0.5)",
									}}
								>
									<img
										src={`${config.baseUrl}/${logo.image}`}
										alt={logo.name}
										className="w-full h-full object-contain"
									/>
								</div>
							))}
							<button
						onClick={handleNext}
						className=" button-gradient hover:reverse-button-gradient font-bold py-2 px-4 rounded-full hover:bg-primary transition duration-300 text-white w-12 h-12"
					>
						❯
					</button>
					</div>

					
				
			)}
		</div>
	);
};

export default AboutCustomers;
