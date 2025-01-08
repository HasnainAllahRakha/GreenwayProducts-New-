import React from "react";
import footerLogo from "/User/Common/NavigatorLogo.svg";
import footerBg from "/User/Footer/footerBg.png";
import { useNavigate, Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      className="bg-grey text-white  font-regular text-center md:text-start"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="isolate_container">
        <div className="flex flex-col lg:flex-row justify-evenly items-end gap-12">
          <div className="mx-auto md:mx-0">
            <img
              src={footerLogo}
              alt="Greenway Products"
              className="mb-8 mx-auto md:mx-0 w-48 md:w-56" // Added width classes for logo size control
            />
            <p className="max-w-sm leading-6 content">
              We specialize in producing high-quality cleaning products.
              Experienced in delivering innovative, efficient, and reliable
              solutions for all your cleaning needs.
            </p>
          </div>
          <div className="flex flex-col mx-auto lg:flex-row gap-10 w-full justify-between">
            <div className="flex-shrink flex flex-col">
              <h3 className="mb-4 whitespace-nowrap subheading">
                Main Menu
              </h3>
              <ul className="space-y-4 content">
                <li>
                  <Link to="/aboutus" onClick={() => handleClick("/aboutus")}>
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/products" onClick={() => handleClick("/products")}>
                    Products
                  </Link>
                </li>
                <li>
                  <Link to="/blog" onClick={() => handleClick("/blog")}>
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contactus"
                    onClick={() => handleClick("/contactus")}
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
            <div className="flex-shrink">
              <h3 className="mb-4 subheading whitespace-nowrap">
                Contact Us
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2  ">
                <div className="space-y-2">
                  <h4 className="subheading inline-block border-b-2 border-[#58addc] md:mb-1 ">
                    Pakistan Office
                  </h4>
                  <p
                    className="content"
                    style={{ wordBreak: "break-word" }}
                  >
                    sales@greenwayproduct.com
                  </p>
                  <p className="content">+92 3011143779</p>
                  <p className="content">
                    16 km Raiwind Rd, Kot Araian
                  </p>
                  <p className="content">
                    Lahore, Pakistan
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="subheading inline-block border-b-2 border-[#58addc] md:mb-1">
                    Dubai Office
                  </h4>
                  <p
                    className="content"
                    style={{ wordBreak: "break-word" }}
                  >
                    globalsales@greenwayproduct.com
                  </p>
                  <p className="content">+971 50 457 5896</p>
                  <p className="content">
                    Meydan Grandstand, 6th Fl, Meydan Rd
                  </p><p className="content">
                    Nad Al Sheba, Dubai, U.A.E.                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-primary isolate_bars">
        <div className="flex flex-col lg:flex-row justify-between items-center">
          <p className="content">
            &copy; 2024 Greenway. All Rights Reserved.
          </p>
          <p className="content">Powered by Digital Stationz</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
