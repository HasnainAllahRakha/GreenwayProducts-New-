import React, { useState, useRef } from "react";
import footerLogo from "/User/Common/NavigatorLogo.svg";
import bgHeader from "/User/Navbar/bgHeader.png";
import { useNavigate, NavLink } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = (link) => {
    // navigate(link); // Navigate to the respective route
    document.activeElement.blur();
    setIsDropdownOpen(false);
  };

  return (
    <>
      <div
        className="bg-grey w-full h-11 bg-cover bg-center flex items-center justify-between isolate_bars"
        style={{ backgroundImage: `url(${bgHeader})` }}
      >
        <h1 className="font-medium content text-white truncate">
          sales@greenwayproduct.com
        </h1>
        <div className="flex space-x-2 sm:space-x-4">
          <a
            href="https://www.instagram.com/greenwayproductspakistan"
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
              <FaInstagram />
            </div>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100089571507582&sk=about"
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
              <FaFacebookF />
            </div>
          </a>
          <a
            href="https://www.linkedin.com/company/greenwayproductspakistan/"
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
              <FaLinkedinIn />
            </div>
          </a>
        </div>
      </div>

      <div className="flex items-center w-full bg-base-100 shadow-md isolate_bars justify-between">
        <div className="flex-start">
          <NavLink className="" to="/">
            <img
              src={footerLogo}
              alt="Greenway Products"
              className="h-10 w-auto"
            />
          </NavLink>
        </div>

        {/* Dropdown button - Moved to the right side */}
        <div className="ml-auto lg:hidden relative">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost p-0 m-0"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>

          {/* Dropdown menu for mobile view */}
          <ul
            tabIndex={0}
            className={`menu menu-sm absolute right-0 mt-2 bg-base-100 rounded-box shadow-lg w-52 p-2 transition-all duration-300 ease-in-out z-50 transform ${
              isDropdownOpen ? "translate-y-0" : "translate-y-[-20px] hidden"
            }`}
            style={{ top: "100%", left: "-170px" }}
          >
            <li>
              <NavLink to="/" onClick={() => handleClick("/")}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/aboutus" onClick={() => handleClick("/aboutus")}>
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink to="/products" onClick={() => handleClick("/products")}>
                Products
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" onClick={() => handleClick("/blog")}>
                Blog
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/exhibition"
                onClick={() => handleClick("/exhibition")}
              >
                Exhibition
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contactus"
                onClick={() => handleClick("/contactus")}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Center menu for larger screens */}
        <div className="hidden lg:flex font-regular">
          <ul className="menu menu-horizontal border-none rounded-none flex-nowrap buttontext p-0 m-0 space-x-5">
            {/* Increased space between nav items */}
            <li>
              <NavLink
                className={({ isActive }) => `
									${isActive ? "text-primary  decoration-2  font-bold" : "text-black"}
										
								 `}
                to="/"
                onClick={() => handleClick("/")}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `
								${isActive ? "text-primary  decoration-2  font-bold " : "text-black"}
									
							 `}
                to="/aboutus"
                onClick={() => handleClick("/aboutus")}
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `
								${isActive ? "text-primary  decoration-2  font-bold" : "text-black"}
									
							 `}
                to="/products"
                onClick={() => handleClick("/products")}
              >
                Products
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => ` 
							${isActive ? "text-primary  decoration-2  font-bold" : "text-black"}
								
						`}
                to="/blog"
                onClick={() => handleClick("/blog")}
              >
                Blogs
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `
								${isActive ? "text-primary  decoration-2  font-bold" : "text-black"}
									
							focus:text-primary  focus:decoration-2  `}
                to="/exhibition"
                onClick={() => handleClick("/exhibition")}
              >
                Exhibition
              </NavLink>
            </li>
            <li>
              <NavLink
                className={({ isActive }) => `
								${isActive ? "text-primary  decoration-2  font-bold" : "text-black"}
									
							focus:text-primary  focus:decoration-2  `}
                to="/contactus"
                onClick={() => handleClick("/contactus")}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
