import React, { useState, useEffect } from "react";
import Catalog from "../components/ReuseableComponents/Catalog";
import Hero from "../components/Home/Hero";
import Category from "../components/ReuseableComponents/Category";
import Showcase from "../components/Home/Showcase";
import PremiumCollection from "../components/ReuseableComponents/PremiumCollection";
import Loader from "../components/ReuseableComponents/Loader";
import ContactForm from "../components/ReuseableComponents/ContactForm";
import absImage from "../assets/abs.jfif";
import cdeImage from "../assets/cde.jpeg";
const items = [
	{ img: absImage, alt: "Mops", title: "Mops" },
	{ img: cdeImage, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
	{ img: cdeImage, alt: "Brooms", title: "Brooms" },
	{ img: absImage, alt: "Cleaning Cloths", title: "Cleaning Cloths" },
	{ img: absImage, alt: "Detergents", title: "Detergents" },
];
const Home = () => {
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		setTimeout(() => {
			setLoading(false);
		}, 1000);
	}, []);
	return (
		<>
			{loading ? (
				<Loader />
			) : (
				<>
					<Hero />
					<Category items={items} />
					<Showcase />
					<PremiumCollection />
					<ContactForm />
					<Catalog />
				</>
			)}
		</>
	);
};

export default Home;
