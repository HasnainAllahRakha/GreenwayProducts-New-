import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/User/Common/Navbar";
import Footer from "../../components/User/Common/Footer";

const Main = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default Main;
