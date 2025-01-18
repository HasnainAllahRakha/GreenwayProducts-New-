import React, { useState } from "react";
import NavigationBar from "../../Component/Admin/Common/NavigationBar";
import Cards from "../../Component/Admin/Dashboard/Cards";
import PotentialTables from "../../Component/Admin/Tables/PotentialTables";
import Products from "./Products";
import Categories from "./Categories";
import Blogs from "../../Component/Admin/Blogs";
import Quotes from "./Quotes";
import UserManagement from "./UserManagement";
import Heading from "../../Component/Admin/Dashboard/Heading";
import PrivilegeManagement from "./PrivilegeManagment";
import Logs from "./Logs";
import Exhibition from "./Exhibition";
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
      case "exhibitions":
        return <Exhibition />;
      case "user-management":
        return permissions.role === "superAdmin" ? <UserManagement /> : null;
      case "privilege":
        return permissions.role === "superAdmin" ? (
          <PrivilegeManagement />
        ) : null;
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
