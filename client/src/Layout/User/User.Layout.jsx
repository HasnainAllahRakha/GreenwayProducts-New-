import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../Component/User/Common/Navbar";
import Footer from "../../Component/User/Common/Footer";

const User = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default User;
