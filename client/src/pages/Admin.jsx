import React, { useState, useEffect } from "react";
import NavigationBar from "../admin/NavigationBar";
import Cards from "../admin/Cards";
import PotentialTables from "../admin/PotentialTables";
import Products from "../admin/Products";
import Categories from "../admin/Categories";
import Blogs from "../admin/Blogs";
import Quotes from "../admin/Quotes";
import UserManagement from "../admin/UserManagement";
import Heading from "../admin/Heading";
import Privilege from "../admin/privilege";
import Logs from "../admin/Logs"
import splashScreen from "../assets/Splash/splashblack.svg";
import splashScreenMobile from "../assets/Splash/splashblackMobile.svg";
import { Layers } from "lucide-react";
import PrivilegeManagement from "../admin/PrivilegeManagment";
import { useSelector } from "react-redux";


const Admin = () => {
  const [selectedOption, setSelectedOption] = useState("dashboard");
  const [showSplash, setShowSplash] = useState(false);
  const [splashClass, setSplashClass] = useState("splash-visible");
  const { permissions, isLoading, error} = useSelector(
    (state) => state.userPermissions
  );

  // useEffect(() => {
  //   console.log("Current role:", permissions.role); // Log the role to the console for debugging
  // }, [role]); // Run this effect whenever role changes

  const handleMenuClick = (option) => {
    setSelectedOption(option);
    // Show splash screen only when switching to dashboard
    if (option === "dashboard") {
      setShowSplash(true);
      setSplashClass("splash-visible");
      // Start slide-up animation
      setTimeout(() => {
        setSplashClass("splash-hidden");
      }, 2000);
      // Remove splash screen completely
      setTimeout(() => {
        setShowSplash(false);
      }, 2800);
    }
  };

  // Initial dashboard load splash screen
  useEffect(() => {
    if (selectedOption === "dashboard") {
      setShowSplash(true);
      setTimeout(() => {
        setSplashClass("splash-hidden");
      }, 1000);
      setTimeout(() => {
        setShowSplash(false);
      }, 1000);
    }
  }, []);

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
        return permissions.role === "superAdmin" ? <Logs/> : null;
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

      {/* Splash Screen */}
      {showSplash && (
        <div className={`splash-container ${splashClass}`}>
          <img
            src={splashScreenMobile}
            alt="Mobile Splash Screen"
            className="splash-image block lg:hidden" // Show on small screens
          />
          <img
            src={splashScreen}
            alt="Desktop Splash Screen"
            className="splash-image hidden lg:block" // Show on large screens
          />
        </div>
      )}
    </div>
  );
};

export default Admin;
