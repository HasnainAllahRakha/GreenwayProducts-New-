import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn,FaYoutube,FaTiktok } from "react-icons/fa";
import { X } from "lucide-react";
import footerLogo from "/User/Common/NavigatorLogo.svg";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Products", path: "/products" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
    { name: "Exhibition", path: "/exhibition" },
  ];

  const activeItem = menuItems.find((item) => item.path === location.pathname);
  const activePage = activeItem ? activeItem.name : "Home";
  const filteredMenuItems = menuItems.filter((item) => item !== activeItem);

  return (
    <nav className="w-full bg-white shadow-md flex flex-wrap lg:flex-nowrap relative">
      {/* Logo Section */}
      <div className="bg-gray-900 isolate_bars shadow-[10px_0_10px_-2px_rgba(0,0,0,0.2)] w-full lg:w-auto">
        <NavLink to="/" className="flex justify-center lg:justify-start">
          <img src={footerLogo} alt="Greenway Products" className="h-auto w-48 lg:w-72" />
        </NavLink>
      </div>

      {/* Mobile Menu Button */}
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        className="lg:hidden absolute right-4 top-4 p-2 text-white hover:text-white"
      >
        {isDropdownOpen ? <X size={24} /> : "☰"}
      </button>

      {/* Desktop Menu */}
      <ul className="hidden lg:flex space-x-6 font-medium text-gray-800 w-full items-end isolate_bars uppercase minicontent font-light">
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

      {/* Active Page + Social Icons - Desktop */}
      <div className="hidden lg:flex items-end isolate_bars">
        <div className="items-center flex space-x-12">
          <span className="text-gray-400 font-light subheading2 uppercase">
            {activePage}
          </span>
          <div className="border-l h-6 border-gray-400"></div>
          <div className="flex space-x-4">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaFacebookF />
            </a>
            <a href="https://www.tiktok.com/@greenwayproductspk" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaTiktok />
            </a>
            <a href="https://www.linkedin.com/company/greenway-products-1/" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaLinkedinIn />
            </a>
          
           
            <a href="https://www.instagram.com/greenwayproductspakistan/" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaInstagram />
            </a>
              
            <a href="https://www.youtube.com/@greenwayproducts1414/" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile/Tablet Menu Dropdown */}
      {isDropdownOpen && (
        <div className="lg:hidden w-full bg-white shadow-lg">
          <ul className="py-4">
            {filteredMenuItems.map((item) => (
              <li key={item.name} className="border-b border-gray-100 last:border-none">
                <NavLink
                  to={item.path}
                  onClick={() => setIsDropdownOpen(false)}
                  className={({ isActive }) =>
                    `block px-6 py-3 ${isActive ? "text-black font-bold bg-gray-50" : "text-gray-600 hover:bg-gray-50"}`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* Mobile/Tablet Social Icons */}
          <div className="flex justify-center space-x-6 py-4 border-t border-gray-100">
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaFacebookF />
            </a>
            <a href="https://www.tiktok.com/@greenwayproductspk" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaTiktok />
            </a>
            <a href="https://www.linkedin.com/company/greenway-products-1/" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaLinkedinIn />
            </a>
          
           
            <a href="https://www.instagram.com/greenwayproductspakistan/" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaInstagram />
            </a>
              
            <a href="https://www.youtube.com/@greenwayproducts1414/" target="_blank" rel="noreferrer" className="p-1 bg-gray-900 text-white rounded-full hover:scale-110 transition-transform duration-300">
              <FaYoutube />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;