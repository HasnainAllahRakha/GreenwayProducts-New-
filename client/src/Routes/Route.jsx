import { createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import User from "../Layout/User/User.Layout"
import ScrollToTop from "../components/Common/ScrollToTop";
import Home from "../Pages/User/Home.Page";
// import AboutUs from "../pages/AboutUs";
// import Blog from "../pages/Blog";
// import ContactUs from "../pages/ContactUs";
// import Product from "../pages/Product";
// import ProductDetails from "../pages/ProductDetails";
// import { Contact} from "lucide-react";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <ScrollToTop />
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
      </>
    ),
    children: [
      {
        path: "",
        element: <Home />,
      },
      // {
      //   path: "/aboutus",
      //   element: <AboutUs />,
      // },
      // {
      //   path: "/blog",
      //   element: <Blog />,
      // },
      // {
      //   path: "/contactus",
      //   element: <ContactUs/>
      // }
      // ,
      // {
      //   path: "/products",
      //   element:<Product/>
      // },
      // {
      //   path: "/product/:id",
      //   element:<ProductDetails/>
      // }
    ],
  },
]);
export default router;
