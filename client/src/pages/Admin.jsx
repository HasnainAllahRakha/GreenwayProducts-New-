import React, { useState } from "react";
import NavigationBar from "../admin/NavigationBar";
import Cards from "../admin/Cards";
import Tables from "../admin/Tables";
import Products from "../admin/Products";
import Categories from "../admin/Categories";
import Blogs from "../admin/Blogs";
import Quotes from "../admin/Quotes";
import UserManagement from "../admin/UserManagement";

const Admin = () => {
  const [selectedOption, setSelectedOption] = useState("dashboard"); // Track the selected option

  const handleMenuClick = (option) => {
    setSelectedOption(option); // Set the selected option when a menu item is clicked
  };

  const renderContent = () => {
    switch (selectedOption) {
      case "dashboard":
        return (
          <>
           <div className="bg-black text-white flex p-4 rounded-lg mt-2">
              <p className="text-[20px]">
                We regret to inform you that the website is in development.....
              </p>
            </div>
            <Cards />
            <div className="pt-6">
              <Tables />
            </div>
            {/* Show development message only on the dashboard */}
           
          </>
        );
      case "products":
        return <Products />; // Render the Products component
      case "categories":
        return <Categories />; // Render the Categories component
      case "blogs":
        return <Blogs />; // Render the Blogs component
      case "quotes":
        return <Quotes />; // Render the Quotes component
      case "user-management":
        return <UserManagement />; // Render the User Management component
      default:
        return null; // Return nothing for undefined options
    }
  };

  return (
    <div className="flex">
      {/* Sidebar and Navbar */}
      <NavigationBar onMenuClick={handleMenuClick} /> {/* Pass the handler to the sidebar */}

      {/* Main content area */}
      <div className="flex-1 lg:ml-[224px] pt-24 p-4 bg-admin">
        {renderContent()} {/* Render content based on the selected option */}
      </div>
    </div>
  );
};

export default Admin;
