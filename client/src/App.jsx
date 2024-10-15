import Navbar from "./components/ReuseableComponents/Navbar.jsx"

import React from "react";
import Footer from "./components/ReuseableComponents/Footer.jsx"
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Blog from "./pages/Blog.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Mops from "./pages/Mops.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";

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
				<Route path="/product/:id" element={<ProductDetails />} />
				<Route path="/mops" element={<Mops />} />
				<Route path="/error" element={<ErrorPage />} />
			</Routes>
			<Footer />
		</>
	);
}
