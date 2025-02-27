import React, { useState, useRef, useEffect } from "react";

import {
  Menu,
  Home,
  Users,
  Settings,
  HelpCircle,
  X,
  Bell,
  User,
  Rss,
  ShoppingCart,
  Pencil,
  LockKeyhole,
  Layers,
  FileClock,
  LogOut,
  Images,
  NotepadText,
} from "lucide-react";
import logo from "/Common/Logo/Logo.svg";
import logosmall from "/Common/Logo/logosmall.svg";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../../Redux/reducers/authSlice";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import ProfileModal from "./Modals/ProfileModal";

const NavigationBar = ({ onMenuClick }) => {
  const profileRef = useRef();
  // Fetch user data and authentication status from Redux
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [activeMenuItem, setActiveMenuItem] = useState("dashboard");
  const { permissions, isLoading, error, role } = useSelector(
    (state) => state.userPermissions
  );
console.log("Your role is",permissions.role)
  // if (!permissions.role) {
  //   // If permissions are undefined, remove GWT_Token and refresh page
  //   localStorage.removeItem("GWT_Token");
  //   localStorage.removeItem("user");
  //   console.error("Permissions not found! Token removed.");
  //   window.location.reload(); // Refresh the page
  // }

  const dispatch = useDispatch();
  const navigate = useNavigate(); // Initialize navigate

  const menuItems = [
    {
      title: "Dashboard",
      icon: <Home className="w-5 h-5" />,
      key: "dashboard",
    },
    {
      title: "Category",
      icon: <Layers className="w-5 h-5" />,
      key: "categories",
    },
    {
      title: "Products",
      icon: <ShoppingCart className="w-5 h-5" />,
      key: "products",
    },
    { title: "Blogs", icon: <NotepadText className="w-5 h-5" />, key: "blogs" },
    {
      title: "Quotes",
      icon: <HelpCircle className="w-5 h-5" />,
      key: "quotes",
    },
    {
      title: "Exhibition",
      icon: <Images className="w-5 h-5" />,
      key: "exhibitions",
    },
    // Only include these items if the role is "superAdmin"
    ...(permissions.role === "superAdmin"
      ? [
          {
            title: "User Management",
            icon: <Users className="w-5 h-5" />,
            key: "user-management",
          },
          {
            title: "Privilege",
            icon: <LockKeyhole className="w-5 h-5" />,
            key: "privilege",
          },
          {
            title: "Logs",
            icon: <FileClock className="w-5 h-5" />,
            key: "logs",
          },
        ]
      : []),
  ];

  const navMenuItems = [
    {
      title: "Profile",
      icon: <User className="w-5 h-5" />,
      onClick: () => setIsProfileModalOpen(true),
    },
    {
      title: "Logout",
      icon: <LogOut className="w-5 h-5" />,
      onClick: () => {
        dispatch(logout());
        navigate("/admin/login");
      },
    },
  ];

  const handleMenuClick = (key) => {
    setActiveMenuItem(key); // Keep the active menu item
    onMenuClick(key); // Notify the parent of the menu click
    setIsSidebarOpen(false); // Close the sidebar for mobile view
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };

    if (isProfileOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isProfileOpen]);

  const handleProfileClick = () => {
    setIsProfileOpen((prevState) => !prevState);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-grey bg-opacity-50 z-50 transition-opacity duration-300 ${
          isSidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsSidebarOpen(false)}
      >
        {/* Mobile Sidebar */}
        <div
          className={`fixed left-0 bg-grey w-64 mt-5 h-full flex flex-col pb-6 transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex justify-between items-center mb-6 p-4">
            <span className="content font-bold text-white">Menu</span>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-grey"
            >
              <X className="w-6 h-6 text-white" />
            </button>
          </div>
          <div className="p-4 flex flex-col items-center mb-6">
            <img src={logosmall} alt="Logo" className="lg:w-20 w-16 h-auto" />
          </div>
          <div className="flex flex-col gap-4 overflow-auto scrollbar-hide">
            {menuItems.map((item) => (
              <button
                key={item.key}
                className="flex items-center gap-2 p-2 pl-8 rounded-md text-white w-full relative group"
                onClick={() => handleMenuClick(item.key)}
              >
                <div
                  className={`absolute top-1/2 transform -translate-y-1/2 left-0 h-full bg-primary transition-all duration-300 ease-in-out ${
                    activeMenuItem === item.key ? "w-[90%]" : "w-[5%]"
                  } group-hover:w-[90%] rounded-r-sm`}
                />
                <div className="flex items-center gap-3 z-10 w-full">
                  {item.icon}
                  <span className="minicontent">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-auto text-center pb-1 text-white font-thin">
            <div className="minicontent">GWP_AD_V1.0</div>
            <div className="minicontent">Powered By Digital Stationz</div>
          </div>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-64 bg-grey shadow-md overflow-auto scrollbar-hide">
        <div className="p-4 flex flex-col items-center mb-6">
          <img src={logo} alt="Logo" className="w-28 h-auto mb-2" />
        </div>
        <div className="flex flex-col gap-4">
          {menuItems.map((item) => (
            <button
              key={item.key}
              className="flex items-center gap-2 p-2 pl-8 rounded-md text-white w-full relative group"
              onClick={() => handleMenuClick(item.key)}
            >
              <div
                className={`absolute top-1/2 transform -translate-y-1/2 left-0 h-full bg-primary transition-all duration-300 ease-in-out ${
                  activeMenuItem === item.key ? "w-[90%]" : "w-[5%]"
                } group-hover:w-[90%] rounded-r-sm`}
              />
              <div className="flex items-center gap-3 z-10 w-full">
                {item.icon}
                <span className="minicontent">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="flex-grow flex flex-col justify-end items-center pb-4 text-white font-thin">
          <div className="text-center">DSZ.GP.AP.1.00</div>
          <div className="text-center">Powered By Digital Stationz</div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <nav className="bg-white shadow-md fixed top-0 z-50 w-full lg:left-64 lg:w-[calc(100%-16rem)] p-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-primary"
                onClick={toggleSidebar}
              >
                <Menu className="w-6 h-6" />
              </button>
              <span className="subheading1 font-bold">Welcome!</span>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative bg-white">
                <button
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-primary"
                  onClick={handleProfileClick}
                >
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white content">
                    {user?.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <span className="hidden md:inline pr-8 truncate max-w-[15ch] overflow-hidden whitespace-nowrap content">
                    {user?.username || "User Name"}
                  </span>
                </button>

                {isProfileOpen && (
                  <div
                    ref={profileRef}
                    className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 z-50 bg-white"
                  >
                    {navMenuItems.map((item, index) => (
                      <button
                        key={index}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-primary w-full content"
                        onClick={item.onClick}
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        <main className="flex-1 pt-16 p-4">
          <div className="max-w-7xl mx-auto mt-3">
            {/* Add your admin components here */}
          </div>
        </main>
      </div>
      <ProfileModal
        user={user}
        isProfileModalOpen={isProfileModalOpen}
        setIsProfileModalOpen={setIsProfileModalOpen}
        onUpdate={() => {
          dispatch(logout());
          navigate("/admin/login");
        }}
      />
    </div>
  );
};

export default NavigationBar;
