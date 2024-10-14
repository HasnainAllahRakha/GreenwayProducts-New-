import "./App.css";
import Catalog from "./components/Catalog";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

import React from "react";
import Footer from "./components/Footer";

function App() {
	return (
		<>
			<Navbar />
			<Catalog />
			<Hero />
			<Footer />
		</>
	);
}
