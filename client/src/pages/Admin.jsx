import React, { useState } from "react";
import NavigationBar from "../admin/NavigationBar";
import Cards from "../admin/Cards";
import Tables from "../admin/Tables";

const Admin = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleMenuClick = () => {
    setIsSidebarOpen((prevState) => !prevState);
  };

  return (
    <div className="flex">
      {/* Sidebar and Navbar */}
      <NavigationBar />

      {/* Main content area */}
      <div className="flex-1 lg:ml-[224px] pt-24 p-4 bg-admin"> {/* Adjust for sidebar width and navbar height */}
        <Cards />
        <div className="pt-6">
        <Tables/>
        </div>
       
      </div>
    </div>
  );
};

export default Admin;
