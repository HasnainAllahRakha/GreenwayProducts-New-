// import React, { useEffect } from "react";
// import { useSelector } from "react-redux";
// import { useDispatch } from "react-redux";
// import { fetchUserPermissions } from "./redux/reducers/userRoleSlice.js";
// import { setUserDataFromLocalStorage } from "./redux/reducers/authSlice.js";
// import { Route, Routes, useLocation, Navigate } from "react-router-dom";
// import Home from "./pages/Home.jsx";
// import Product from "./pages/Product.jsx";
// import ContactUs from "./pages/ContactUs.jsx";
// import Blog from "./pages/Blog.jsx";
// import AboutUs from "./pages/AboutUs.jsx";
// import ProductDetails from "./pages/ProductDetails.jsx";
// // import Logs from "./admin/Logs.jsx";
// import Mops from "./pages/Mops.jsx";
// import ErrorPage from "./pages/ErrorPage.jsx";
// import CategoryShow from "./components/ProductPage/ProductCategoryShow/CategoryShow.jsx";
// import Login from "./admin/Login.jsx";
// import Signup from "./admin/Signup.jsx";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import Admin from "./pages/Admin.jsx";
// import Category from "./admin/pages/Category.jsx";
// import ScrollToTop from "./ScrollToTop";
// import SingleBlog from "./components/Blog/SingleBlog.jsx";
// import ResetPassword from "./admin/ResetPassword.jsx";
// import NavigateToTop from "./components/ReuseableComponents/NavigateToTop.jsx";

// const validPaths = [
// 	"/",
// 	"/products",
// 	"/aboutus",
// 	"/blog",
// 	"/contactus",
// 	"/mops",
// 	"/single-blog", // Add this line
// ];

// function App() {
// 	const dispatch = useDispatch();
// 	const location = useLocation();
// 	const user = localStorage.getItem("user");
// 	const { isAuthenticated } = useSelector((state) => state.auth); // Get authentication status from Redux
// 	const { permissions, isLoading, error } = useSelector(
// 		(state) => state.userPermissions
// 	);
// 	const isValidPath =
// 		validPaths.includes(location.pathname) ||
// 		location.pathname.startsWith("/product/") ||
// 		location.pathname.startsWith("/categoryShow/") ||
// 		location.pathname.startsWith("/single-blog/");

// 	useEffect(() => {
// 		dispatch(setUserDataFromLocalStorage());
// 	}, [dispatch]);
// 	useEffect(() => {
// 		if (isAuthenticated) {
// 			dispatch(fetchUserPermissions())
// 				.unwrap()
// 				.then((permissions) => {
// 					// console.log("Successfully fetched user permissions:", permissions);
// 				})
// 				.catch((error) => {
// 					// console.error("Error fetching user permissions:", error);
// 				});
// 		}
// 	}, [dispatch, isAuthenticated]);
// 	useEffect(() => {
// 		if (isAuthenticated) {
// 			// console.log("Current permissions state:", permissions);
// 			// console.log("Loading state:", isLoading);
// 			if (error) {
// 				console.error("Permissions error state:", error);
// 			}
// 		}
// 	}, [permissions, isLoading, error, isAuthenticated]);

// 	return (
// 		<>
// 			<ToastContainer
// 				position="top-center"
// 				autoClose={5000}
// 				hideProgressBar={false}
// 				newestOnTop={false}
// 				closeOnClick
// 				rtl={false}
// 				pauseOnFocusLoss
// 				draggable
// 				pauseOnHover
// 			/>

// 			{isValidPath && <Navbar />}
// 			<ScrollToTop />
// 			<Routes>
// 				<Route path="/single-blog/:blogId" element={<SingleBlog />} />
// 				<Route path="/" element={<Home />} />
// 				<Route path="/products" element={<Product />} />
// 				<Route path="/aboutus" element={<AboutUs />} />
// 				<Route path="/blog" element={<Blog />} />
// 				<Route path="/contactus" element={<ContactUs />} />
// 				<Route path="/product/:id" element={<ProductDetails />} />
// 				<Route path="/categoryShow/:name" element={<CategoryShow />} />

// 				{/* Protected auth routes - redirect to admin if already logged in */}
// 				<Route
// 					path="/admin/login"
// 					element={isAuthenticated ? <Navigate to="/admin" /> : <Login />}
// 				/>
// 				<Route
// 					path="/admin/DigitalStationz#898649627268263872368223signUp"
// 					element={isAuthenticated ? <Navigate to="/admin" /> : <Signup />}
// 				/>
// 				<Route
// 					path="/reset-password/:token"
// 					element={
// 						isAuthenticated ? <Navigate to="/admin" /> : <ResetPassword />
// 					}
// 				/>

// 				{/* Protected admin routes - redirect to login if not authenticated */}
// 				<Route
// 					path="/admin"
// 					element={isAuthenticated ? <Admin /> : <Navigate to="/admin/login" />}
// 				/>
// 				{/* <Route
// 					path="/admin/logs/hidden/14082002"
// 					element={isAuthenticated ? <Logs /> : <Navigate to="/admin/login" />}
// 				/> */}
// 				<Route
// 					path="/admin/category"
// 					element={
// 						isAuthenticated ? <Category /> : <Navigate to="/admin/login" />
// 					}
// 				/>

// 				<Route path="*" element={<ErrorPage />} />

// 			</Routes>
// 			<NavigateToTop/>
// 			{isValidPath && <Footer />}
// 		</>
// 	);
// }

// export default App;
