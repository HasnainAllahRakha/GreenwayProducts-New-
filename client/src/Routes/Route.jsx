import React, { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { fetchUserPermissions } from "../Redux/reducers/userRoleSlice";
import { setUserDataFromLocalStorage } from "../Redux/reducers/authSlice";
import { ToastContainer } from "react-toastify";
import User from "../Layout/User/User.Layout";
import ScrollToTop from "../Component/User/Common/ScrollToTop";
import Home from "../Pages/User/Home.Page";
import AboutUs from "../Pages/User/About_Us.Page";
import Blog from "../Pages/User/Blog.Page";
import ContactUs from "../Pages/User/Contact_Us.Page";
import Product from "../Pages/User/Product.Page";
import ProductDetails from "../Pages/User/Product_Details.Page";
import CategoryShow from "../Component/User/Product/ProductCategoryShow/CategoryShow";
import SingleBlog from "../Component/User/Blog/SingleBlog";
import ErrorPage from "../Pages/Common/Error404_Page";
import NavigateToTop from "../Component/User/Common/NavigateToTop";
import Admin from "../Pages/Admin/Admin.Page";
import Login from "../Pages/Admin/Admin.Login";
import ResetPassword from "../Pages/Admin/ResetPassword";
import Category from "../Pages/Admin/Category";
import AdminLayout from "../Layout/Admin/Admin.Layout";
import Exhibition from "../Pages/User/Exhibition.Page";

const AppRouter = () => {
  const dispatch = useDispatch();

  const user = localStorage.getItem("user");
  const { isAuthenticated } = useSelector((state) => state.auth); // Get authentication status from Redux
  const { permissions, isLoading, error } = useSelector(
    (state) => state.userPermissions
  );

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

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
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
          <User />
          <NavigateToTop />
          <ScrollToTop />
        </>
      ),
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "/about",
          element: <AboutUs />,
        },
        {
          path: "/blogs",
          element: <Blog />,
        },
        {
          path: "/contact",
          element: <ContactUs />,
        },
        {
          path: "/products",
          element: <Product />,
        },
        {
          path: "/exhibition",
          element: <Exhibition />,
        },
        {
          path: "/product/:id",
          element: <ProductDetails />,
        },
        {
          path: "/categoryShow/:name",
          element: <CategoryShow />,
        },
        {
          path: "/single-blog/:blogId",
          element: <SingleBlog />,
        },
      ],
    },
    {
      path: "*",
      element: <ErrorPage />,
    },
    {
      path: "/admin",
      element: (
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
          <AdminLayout />
          {/* Conditionally render NavigateToTop based on the current path */}
          {window.location.pathname !== "/admin/login" && <NavigateToTop />}
          <ScrollToTop />
        </>
      ),
      children: [
        {
          path: "",
          element: isAuthenticated ? <Admin /> : <Login />,
        },
        {
          path: "login",
          element: isAuthenticated ? <Admin /> : <Login />,
        },
        // {
        //   path: "/admin/DigitalStationz#898649627268263872368223signUp",
        //   element: isAuthenticated ? <Admin /> : <Signup />,
        // },
        {
          path: "reset-password/:GWP_Token",
          element: isAuthenticated ? <Admin /> : <ResetPassword />,
        },
        {
          path: "admin/category",
          element: isAuthenticated ? <Category /> : <Login />,
        },
      ],
    },
    {
      path: "/",
      element: (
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
          <NavigateToTop />
          <AdminLayout />
          <ScrollToTop />
        </>
      ),
      children: [
        {
          path: "reset-password/:GWP_Token",
          element: isAuthenticated ? <Admin /> : <ResetPassword />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};
export default AppRouter;
