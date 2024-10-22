import React, { useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux"; // Import useSelector from react-redux
import Navbar from "./components/ReuseableComponents/Navbar.jsx";
import Footer from "./components/ReuseableComponents/Footer.jsx";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Blog from "./pages/Blog.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Mops from "./pages/Mops.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import CategoryShow from "./components/ProductPage/ProductCategoryShow/CategoryShow.jsx";
import Login from "./admin/Login.jsx";
import Signup from "./admin/Signup.jsx";
import ForgetPassword from "./admin/ForgetPassword.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Admin from "./pages/Admin.jsx";
import PrivateRoute from "./protectedroutes/PrivateRoute.jsx";

const validPaths = [
	"/",
	"/products",
	"/aboutus",
	"/blog",
	"/contactus",
	"/mops",
];

function App() {
	const location = useLocation();
	const navigate = useNavigate(); // Initialize useNavigate
	const isAuthenticated = useSelector((state) => state.auth.isAuthenticated); // Get authentication status from Redux

	const isValidPath =
		validPaths.includes(location.pathname) ||
		location.pathname.startsWith("/product/") ||
		location.pathname.startsWith("/categoryShow/");

	useEffect(() => {
		// Check if the user is authenticated based on localStorage
		const token = localStorage.getItem("token");
		if (token) {
			console.log(token);
			// If the user is logged in, navigate to the /admin route
			navigate("/admin");
		} else {
			// If not logged in, navigate to the login page
			navigate("/admin/login");
		}
	}, [navigate]); // Run effect on mount and when navigate changes

	return (
		<>
			<ToastContainer
				position="top-center"
				autoClose={5000}
				hideProgressBar={false}
				newestOnTop={false}
				closeOnClick
				rtl={false}
				pauseOnFocusLoss
				draggable
				pauseOnHover
			/>

			{isValidPath && <Navbar />}
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/products" element={<Product />} />
				<Route path="/aboutus" element={<AboutUs />} />
				<Route path="/blog" element={<Blog />} />
				<Route path="/contactus" element={<ContactUs />} />
				<Route path="/product/:id" element={<ProductDetails />} />
				<Route path="/mops" element={<Mops />} />
				<Route path="/categoryShow/:name" element={<CategoryShow />} />
				<Route path="/admin/login" element={<Login />} />
				<Route path="/admin/signUp" element={<Signup />} />
				<Route path="/admin/forgetpassword" element={<ForgetPassword />} />
				{/* Protect the /admin/ route */}
				<Route path="/admin/*" element={<PrivateRoute element={<Admin />} />} />
				<Route path="*" element={<ErrorPage />} />
			</Routes>
			{isValidPath && <Footer />}
		</>
	);
}

export default App;
