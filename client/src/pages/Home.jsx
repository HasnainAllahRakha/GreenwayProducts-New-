import React from "react";
import Catalog from "../components/Home/Catalog";
import Hero from "../components/Home/Hero";
import Category from "../components/Home/Category";
import Showcase from "../components/Home/Showcase";
import PremiumCollection from "../components/Home/PremiumCollection";

const Home = () => {
	return (
		<>
			<Hero />
			<Category />
			<Showcase />
			<PremiumCollection />
			<Catalog />
		</>
	);
};

export default Home;
