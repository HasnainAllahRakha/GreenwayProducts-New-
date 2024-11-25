import React, { useState, useRef } from "react";
import footerLogo from "../../assets/footerLogo.svg";
import bgHeader from "../../assets/bgHeader.png";
import { useNavigate, Link } from "react-router-dom";
import SearchBarNew from "../ReuseableComponents/SearchBarNew";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";

const Navbar = () => {
  const [activeLink, setActiveLink] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = (link) => {
    setActiveLink(link);
    navigate(link); // Navigate to the respective route
    setIsDropdownOpen(false);
  };

  return (
    <>
      <div className="navbar bg-base-100 px-4 lg:px-16 shadow-md">
        <div className="navbar-start">
          <Link className="text-xl" to="/">
            <img
              src={footerLogo}
              alt="Greenway Products"
              className="h-10 w-auto mx-auto px-2" // Added consistent padding
            />
          </Link>
        </div>

        {/* Dropdown button - Moved to the right side */}
        <div className="ml-auto lg:hidden relative">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost"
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
            style={{ top: "100%", left: "-150px" }}
          >
            <li>
              <Link to="/" onClick={() => handleClick("/")}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" onClick={() => handleClick("/products")}>
                Products
              </Link>
            </li>
            <li>
              <Link to="/blog" onClick={() => handleClick("/blog")}>
                Blog
              </Link>
            </li>
            <li>
              <Link to="/aboutus" onClick={() => handleClick("/aboutus")}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contactus" onClick={() => handleClick("/contactus")}>
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Center menu for larger screens */}
        <div className="navbar-center hidden lg:flex font-regular text-lg justify-between">
          <ul className="menu menu-horizontal space-x-3 px-2">
            {" "}
            {/* Added padding */}
            <li>
              <Link
                className={`text-lg ${
                  activeLink === "/"
                    ? "text-primary underline decoration-2 underline-offset-4 font-bold"
                    : "text-black"
                } focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
                to="/"
                onClick={() => handleClick("/")}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={`text-lg ${
                  activeLink === "/products"
                    ? "text-primary underline decoration-2 underline-offset-4 font-bold"
                    : "text-black"
                } focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
                to="/products"
                onClick={() => handleClick("/products")}
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                className={`text-lg ${
                  activeLink === "/blog"
                    ? "text-primary underline decoration-2 underline-offset-4 font-bold"
                    : "text-black"
                } focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
                to="/blog"
                onClick={() => handleClick("/blog")}
              >
                Blog
              </Link>
            </li>
            <li>
              <Link
                className={`text-lg ${
                  activeLink === "/aboutus"
                    ? "text-primary underline decoration-2 underline-offset-4 font-bold"
                    : "text-black"
                } focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
                to="/aboutus"
                onClick={() => handleClick("/aboutus")}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                className={`text-lg ${
                  activeLink === "/contactus"
                    ? "text-primary underline decoration-2 underline-offset-4 font-bold"
                    : "text-black"
                } focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
                to="/contactus"
                onClick={() => handleClick("/contactus")}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Navbar;
