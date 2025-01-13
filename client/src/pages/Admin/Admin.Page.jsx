import React, { useState } from "react";
import NavigationBar from "../../Component/Admin/Common/NavigationBar";
import Cards from "../../admin/Cards";
import PotentialTables from "../../admin/PotentialTables";
import Products from "../../admin/Products";
import Categories from "../../admin/Categories";
import Blogs from "../../admin/Blogs";
import Quotes from "../../admin/Quotes";
import UserManagement from "../../admin/UserManagement";
import Heading from "../../admin/Heading";
import PrivilegeManagement from "../../admin/PrivilegeManagment";
import Logs from "../../admin/Logs";
import { useSelector } from "react-redux";

const Admin = () => {
  const [selectedOption, setSelectedOption] = useState("dashboard");
  const { permissions } = useSelector((state) => state.userPermissions);

  const handleMenuClick = (option) => {
    setSelectedOption(option);
  };

  const renderContent = () => {
    switch (selectedOption) {
      case "dashboard":
        return (
          <>
            <Heading />
            <Cards />
            <div className="pt-6">
              <PotentialTables />
            </div>
          </>
        );
      case "products":
        return <Products />;
      case "categories":
        return <Categories />;
      case "blogs":
        return <Blogs />;
      case "quotes":
        return <Quotes />;
      case "user-management":
        return permissions.role === "superAdmin" ? <UserManagement /> : null;
      case "privilege":
        return permissions.role === "superAdmin" ? <PrivilegeManagement /> : null;
      case "logs":
        return permissions.role === "superAdmin" ? <Logs /> : null;
      default:
        return null;
    }
  };

  return (
    <div className="flex relative">
      <NavigationBar onMenuClick={handleMenuClick} />

      <div className="flex-1 lg:ml-[224px] pt-24 p-4 bg-admin">
        {renderContent()}
      </div>
    </div>
  );
};

export default Admin;
