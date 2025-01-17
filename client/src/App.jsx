import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchUserPermissions } from "./Redux/reducers/userRoleSlice.js";
import { setUserDataFromLocalStorage } from "./Redux/reducers/authSlice.js";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import Product from "./Pages/Product.jsx";
import ContactUs from "./Pages/ContactUs.jsx";
import Blog from "./Pages/Blog.jsx";
import AboutUs from "./Pages/AboutUs.jsx";
import ProductDetails from "./Pages/User/Product_Details.Page";
// import Logs from "./Admin/Logs.jsx";
import Mops from "./Pages/Mops.jsx";
import ErrorPage from "./Pages/ErrorPage.jsx";
import CategoryShow from "./Components/ProductPage/ProductCategoryShow/CategoryShow.jsx";
import Login from "./Admin/Login.jsx";
import Signup from "./admin/Signup.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Admin from "./Pages/Admin.jsx";
import Category from "./Admin/Pages/Category.jsx";
import ScrollToTop from "./ScrollToTop";
import SingleBlog from "./Components/Blog/SingleBlog.jsx";
import ResetPassword from "./Admin/ResetPassword.jsx";
import NavigateToTop from "./Components/ReuseableComponents/NavigateToTop.jsx";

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
  const { isAuthenticated } = useSelector((state) => state.auth); // Get authentication status from Redux
  const { permissions, isLoading, error } = useSelector(
    (state) => state.userPermissions
  );
  const isValidPath =
    validPaths.includes(location.pathname) ||
    location.pathname.startsWith("/product/") ||
    location.pathname.startsWith("/categoryShow/") ||
    location.pathname.startsWith("/single-blog/");

  useEffect(() => {
    dispatch(setUserDataFromLocalStorage());
  }, [dispatch]);
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchUserPermissions())
        .unwrap()
        .then((permissions) => {
          // console.log("Successfully fetched user permissions:", permissions);
        })
        .catch((error) => {
          // console.error("Error fetching user permissions:", error);
        });
    }
  }, [dispatch, isAuthenticated]);
  useEffect(() => {
    if (isAuthenticated) {
      // console.log("Current permissions state:", permissions);
      // console.log("Loading state:", isLoading);
      if (error) {
        console.error("Permissions error state:", error);
      }
    }
  }, [permissions, isLoading, error, isAuthenticated]);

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
        <Route path="/categoryShow/:name" element={<CategoryShow />} />

        {/* Protected auth routes - redirect to Admin if already logged in */}
        <Route
          path="/Admin/login"
          element={isAuthenticated ? <Navigate to="/Admin" /> : <Login />}
        />
        <Route
          path="/Admin/DigitalStationz#898649627268263872368223signUp"
          element={isAuthenticated ? <Navigate to="/Admin" /> : <Signup />}
        />
        <Route
          path="/reset-password/:token"
          element={
            isAuthenticated ? <Navigate to="/Admin" /> : <ResetPassword />
          }
        />

        {/* Protected Admin routes - redirect to login if not authenticated */}
        <Route
          path="/Admin"
          element={isAuthenticated ? <Admin /> : <Navigate to="/Admin/login" />}
        />
        {/* <Route
					path="/Admin/logs/hidden/14082002"
					element={isAuthenticated ? <Logs /> : <Navigate to="/Admin/login" />}
				/> */}
        <Route
          path="/Admin/category"
          element={
            isAuthenticated ? <Category /> : <Navigate to="/Admin/login" />
          }
        />

        <Route path="*" element={<ErrorPage />} />
      </Routes>
      <NavigateToTop />
      {isValidPath && <Footer />}
    </>
  );
}

export default App;
