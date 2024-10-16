import React, { useState, useEffect } from 'react';
import Catalog from "../components/Home/Catalog";
import Hero from "../components/Home/Hero";
import Category from "../components/Home/Category";
import Showcase from "../components/Home/Showcase";
import PremiumCollection from "../components/Home/PremiumCollection";
import Loader from "../components/ReuseableComponents/Loader"

const Home = () => {
	const [loading, setLoading] = useState(true);

	useEffect(() => {
	  setTimeout(() => {
		setLoading(false);
	  }, 3000); 
	}, []);
	return (
		<>
		  {loading ? (
			<Loader />
		  ) : (
			<>
			  <Hero />
			  <Category />
			  <Showcase />
			  <PremiumCollection />
			  <Catalog />
			</>
		  )}
		</>
	  );
	  
};

export default Home;
