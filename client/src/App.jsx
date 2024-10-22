import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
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
import { ToastContainer } from "react-toastify"; // Import ToastContainer
import "react-toastify/dist/ReactToastify.css"; // Import Toastify CSS
import Admin from "./pages/Admin.jsx";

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

  // Check if the current path is valid or starts with '/product/' or '/categoryShow/'
  const isValidPath =
    validPaths.includes(location.pathname) ||
    location.pathname.startsWith("/product/") ||
    location.pathname.startsWith("/categoryShow/");

  return (
    <>
      {/* ToastContainer needs to be placed here for global usage */}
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
        <Route path="/admin/" element={<Admin />} />

        {/* Catch-all route for non-existent pages */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
      {isValidPath && <Footer />}
    </>
  );
}

export default App;
