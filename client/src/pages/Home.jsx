import React from "react";
import Catalog from "../components/Home/Catalog";
import Hero from "../components/Home/Hero";
import Category from "../components/Home/Category";
import Showcase from "../components/Home/Showcase";

const Home = () => {
	return (
		<>
			<Hero />
			<Category />
			<Showcase />
			<Catalog />
		</>
	);
};

export default Home;
