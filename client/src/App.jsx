import React, { useEffect } from "react";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Navbar from "./components/ReuseableComponents/Navbar.jsx";
import Footer from "./components/ReuseableComponents/Footer.jsx";
import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Blog from "./pages/Blog.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Logs from "./admin/Logs.jsx";
import Mops from "./pages/Mops.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import CategoryShow from "./components/ProductPage/ProductCategoryShow/CategoryShow.jsx";
import Login from "./admin/Login.jsx";
import Signup from "./admin/Signup.jsx";
import ForgetPassword from "./admin/ForgetPassword.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Admin from "./pages/Admin.jsx";
import { setUserDataFromLocalStorage } from "./redux/reducers/authSlice.js";
import Category from "./admin/pages/Category.jsx";
import ScrollToTop from "./ScrollToTop";
import SingleBlog from "./components/Blog/SingleBlog.jsx";

const validPaths = [
	"/",
	"/products",
	"/aboutus",
	"/blog",
	"/contactus",
	"/mops",
	"/single-blog", // Add this line
];

function App() {
	const dispatch = useDispatch();
	const location = useLocation();
	const user = localStorage.getItem("user");
	const isValidPath =
		validPaths.includes(location.pathname) ||
		location.pathname.startsWith("/product/") ||
		location.pathname.startsWith("/categoryShow/") ||
		location.pathname.startsWith("/single-blog/"); // Update this line to include single-blog

	useEffect(() => {
		dispatch(setUserDataFromLocalStorage());
	}, [dispatch]);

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
			<ScrollToTop />
			<Routes>
				<Route path="/single-blog/:blogId" element={<SingleBlog />} />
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

				<Route
					path="/admin"
					element={user ? <Admin /> : <Navigate to="/admin/login" />}
				/>
				<Route
					path="/admin/logs/hidden/14082002"
					element={user ? <Logs /> : <Navigate to="/admin/login" />}
				/>
				<Route
					path="/admin/category"
					element={user ? <Category /> : <Navigate to="/admin/login" />}
				/>

				<Route path="*" element={<ErrorPage />} />
			</Routes>
			{isValidPath && <Footer />}
		</>
	);
}

export default App;
