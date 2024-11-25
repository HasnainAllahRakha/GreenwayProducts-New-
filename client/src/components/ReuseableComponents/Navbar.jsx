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
      <div
        className="bg-grey w-full h-11 bg-cover bg-center flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20"
        style={{ backgroundImage: `url(${bgHeader})` }}
      >
        <h1 className="font-medium text-sm sm:text-md text-white truncate">
          sales@greenwayproduct.com
        </h1>
        <div className="flex space-x-2 sm:space-x-4 pr-2 sm:pr-6 ">
          <a
            href="https://www.instagram.com/greenwayproductspakistan"
            target="_blank"
            rel="noreferrer"
          >
            <div className=" flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
              <FaInstagram />
            </div>
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=100089571507582&sk=about"
            target="_blank"
            rel="noreferrer"
          >
            <div className=" flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
              <FaFacebookF />
            </div>
          </a>
          <a
            href="https://www.linkedin.com/company/greenwayproductspakistan/"
            target="_blank"
            rel="noreferrer"
          >
            <div className=" flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
              <FaLinkedinIn />
            </div>
          </a>
        </div>
      </div>

      <div className="navbar bg-base-100 px-8 lg:px-8 shadow-md">
        <div className="navbar-start">
          <Link className="text-xl" to="/">
            <img
              src={footerLogo}
              alt="Greenway Products"
              className="h-10 w-auto mx-auto"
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
        <div className="navbar-end hidden lg:flex font-regular text-lg">
          <ul className="menu menu-horizontal space-x-8">
            {" "}
            {/* Increased space between nav items */}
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
