import Navbar from "./components/Navbar";

import React from "react";
import Footer from "./components/Footer";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Blog from "./pages/Blog.jsx";
import AboutUs from "./pages/AboutUs.jsx";

import { Route, Routes } from "react-router-dom";

export default function App() {
	return (
		<>
			<Navbar />
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/products" element={<Product />} />
				<Route path="/aboutus" element={<AboutUs />} />
				<Route path="/blog" element={<Blog />} />
				<Route path="/contactus" element={<ContactUs />} />
			</Routes>
			<Footer />
		</>
	);
}
