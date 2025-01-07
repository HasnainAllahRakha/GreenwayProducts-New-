import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/Common/User/Navbar";
import Footer from "../../components/Common/User/Footer";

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
