import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import footerLogo from "/User/Common/NavigatorLogo.svg";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  // Mapping paths to display names, including Home
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/aboutus" },
    { name: "Products", path: "/products" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contactus" },
    { name: "Exhibition", path: "/exhibition" },
  ];

  // Get current active page
  const activeItem = menuItems.find((item) => item.path === location.pathname);
  const activePage = activeItem ? activeItem.name : "Home";

  // Filter out the active item from the navigation list
  const filteredMenuItems = menuItems.filter((item) => item !== activeItem);

  return (
    <nav className="w-full bg-white shadow-md flex ">
      {/* Logo Section */}
      <div className="bg-gray-900  isolate_bars shadow-[10px_0_10px_-2px_rgba(0,0,0,0.2)]">
        <NavLink to="/">
          <img src={footerLogo} alt="Greenway Products" className="h-auto w-72" />
        </NavLink>
      </div>

      {/* Center Menu */}
      <ul className="hidden md:flex space-x-6 font-medium text-gray-800 w-full  items-end isolate_bars uppercase minicontent font-light">
        {filteredMenuItems.map((item) => (
          <li key={item.name}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                isActive ? "text-black font-bold" : "hover:text-gray-500"
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>

      {/* Active Page Name + Social Icons */}
      <div className="flex items-end isolate_bars ">
        <div className="items-center flex  space-x-12">
        <span className="text-gray-400 font-light subheading2 uppercase">{activePage}</span>
        <div className="border-l h-6 border-gray-400"></div>
        <div className="flex space-x-4">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full">
            <FaLinkedinIn className="scale-100" />
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full">
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full">
            <FaInstagram />
          </a>
        </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <button onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
          ☰
        </button>
      </div>

      {/* Dropdown for Mobile */}
      {isDropdownOpen && (
        <div className="absolute top-14 right-6 bg-white shadow-lg p-4 rounded-md md:hidden">
          <ul className="space-y-3">
            {filteredMenuItems.map((item) => (
              <li key={item.name}>
                <NavLink to={item.path} onClick={() => setIsDropdownOpen(false)}>
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
