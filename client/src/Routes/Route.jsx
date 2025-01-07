import { createBrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Main from "../Layout/User/User.Layout";
import ScrollToTop from "../components/Common/ScrollToTop";
import Home from "../pages/User/Home.Page";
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
        <Main />
      </>
    ),
    children:[
        {
            path: "",
            element: <Home />,
        }
    ]
  },
]);
