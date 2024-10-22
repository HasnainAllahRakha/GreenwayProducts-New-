import React, { useState } from "react";
import NavigationBar from "../admin/NavigationBar";


const Admin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setIsSidebarOpen((prevState) => !prevState);
  };

  return (
    <>
      <NavigationBar />
    </>
  );
};

export default Admin;
