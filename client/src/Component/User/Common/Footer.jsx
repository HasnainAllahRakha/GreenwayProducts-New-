import React from "react";
import footerLogo from "/User/Common/NavigatorLogo.svg";
import footerBg from "/User/Footer/footerBg.png";
import { useNavigate, Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="bg-footercolor text-white  font-regular"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="isolate_container ">
        <div className="flex w-full flex-col lg:flex-row">
          <div className="flex-col flex md:flex-row  lg:w-2/5 w-full container_difference">
            <div className="w-full md:w-1/2 flex-col justify-center md:justify-start  items-end">
              <img
                src={footerLogo}
                alt="Greenway Products"
                className="mb-8 mx-auto md:mx-0 w-48 md:w-56" // Added width classes for logo size control
              />
              <p className="max-w-sm leading-6 content text-justify md:text-left">
                We specialize in producing high-quality cleaning products.
                Experienced in delivering innovative, efficient, and reliable
                solutions for all your cleaning needs.
              </p>
            </div>

            <div className="w-full md:w-1/2 flex justify-center md:justify-end lg:justify-start items-end">
              <ul className="space-y-4 content ">
                <h3 className=" whitespace-nowrap subheading">Main Menu</h3>
                <li className="flex w-full justify-center md:justify-end lg:justify-start ">
                  <Link to="/aboutus" onClick={() => handleClick("/aboutus")}>
                    About Us
                  </Link>
                </li>
                <li className="flex w-full justify-center md:justify-end lg:justify-start">
                  <Link to="/products" onClick={() => handleClick("/products")}>
                    Products
                  </Link>
                </li>
                <li className="flex w-full justify-center md:justify-end lg:justify-start">
                  <Link to="/blog" onClick={() => handleClick("/blog")}>
                    Blogs
                  </Link>
                </li>
                <li className="flex w-full justify-center md:justify-end lg:justify-start">
                  <Link
                    to="/exhibition"
                    onClick={() => handleClick("/exhibition")}
                  >
                    Exhibition
                  </Link>
                </li>
                <li className="flex w-full justify-center md:justify-end lg:justify-start">
                  <Link
                    to="/contactus"
                    onClick={() => handleClick("/contactus")}
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="flex lg:w-3/5 w-full flex-col space-y-6  justify-between lg:justify-end items-end">
            <div className="w-full lg:hidden">
              {" "}
              <div className="flex w-full md:w-7/12 justify-start md:justify-end">
                <h3 className="heading ">Contact Us</h3>
              </div>
            </div>

            <div className="flex-col flex md:flex-row w-full justify-between space-y-6 md:space-y-0">
              <div className="flex-col flex space-y-4  ">
                <h4 className="subheading inline-block border-b-2 border-primary md:mb-1 ">
                  Pakistan Office
                </h4>
                <p className="content" style={{ wordBreak: "break-word" }}>
                  sales@greenwayproduct.com
                </p>
                <p className="content">+92 3011143779</p>
                <p className="content">16 km Raiwind Rd, Kot Araian</p>
                <p className="content">Lahore, Pakistan</p>
              </div>
              <div className="flex-col space-y-4 flex">
                <h4 className="subheading inline-block border-b-2 border-primary md:mb-1">
                  Dubai Office
                </h4>
                <p className="content" style={{ wordBreak: "break-word" }}>
                  globalsales@greenwayproduct.com
                </p>
                <p className="content">+971 58 679 0935</p>
                <p className="content">Meydan Grandstand, 6th Fl, Meydan Rd</p>
                <p className="content">Nad Al Sheba, Dubai, U.A.E. </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 isolate_bars">
        <div className="flex flex-col lg:flex-row justify-between items-center">
          <p className="content">&copy; 2024 Greenway. All Rights Reserved.</p>
          <p className="content">Powered by Digital Stationz</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
