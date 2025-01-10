import { createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import User from "../Layout/User/User.Layout"
import ScrollToTop from "../Component/User/Common/ScrollToTop";
import Home from "../Pages/User/Home.Page";
import AboutUs from "../Pages/User/About_Us.Page";
import Blog from "../Pages/User/Blog.Page";
import ContactUs from "../Pages/User/Contact_Us.Page";
import Product from "../Pages/User/Product.Page";
import ProductDetails from "../Pages/User/Product_Details.Page";
import CategoryShow from "../Component/User/Product/ProductCategoryShow/CategoryShow";
import SingleBlog from "../Component/User/Blog/SingleBlog";
import ErrorPage from "../pages/Common/Error404_Page";
import NavigateToTop from "../Component/User/Common/NavigateToTop";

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
        <User/>
        <NavigateToTop/>
        <ScrollToTop />
      </>
    ),
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/aboutus",
        element: <AboutUs />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/contactus",
        element: <ContactUs/>
      }
      ,
      {
        path: "/products",
        element:<Product/>
      },
      {
        path: "/product/:id",
        element:<ProductDetails/>
      }
      ,
      {
        path:"/categoryShow/:name",
        element:<CategoryShow />
      },
      {
        path:"/single-blog/:blogId",
        element:<SingleBlog />
      },
    ],
   
  },
  {
     path: "*",
    element: <ErrorPage />,
  },
  
]);
export default router;
