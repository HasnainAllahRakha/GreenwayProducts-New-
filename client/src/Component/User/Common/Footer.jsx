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
      <div className="container mx-auto px-12 py-12 md:py-20">
        <div className="flex flex-col md:flex-row justify-evenly items-end gap-12">
          <div className="mx-auto md:mx-0">
            <img
              src={footerLogo}
              alt="Greenway Products"
              className="mb-8 mx-auto md:mx-0 w-48 md:w-56" // Added width classes for logo size control
            />
            <p className="text-sm font-regular md:text-[18px] max-w-sm leading-6">
              We specialize in producing high-quality cleaning products.
              Experienced in delivering innovative, efficient, and reliable
              solutions for all your cleaning needs.
            </p>
          </div>
          <div className="flex flex-col mx-auto md:flex-row gap-10 w-full justify-between">
            <div className="flex-shrink text-sm flex flex-col">
              <h3 className="text-lg mb-4 md:text-[24px] font-bold whitespace-nowrap">
                Main Menu
              </h3>
              <ul className="space-y-4 md:text-[18px]">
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
              <h3 className="text-lg mb-4 md:text-[24px] font-bold whitespace-nowrap">
                Contact Us
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2  md:text-[24px]">
                <div className="space-y-2">
                  <h4 className="font-medium inline-block border-b-2 border-[#58addc] md:mb-1 ">
                    Pakistan Office
                  </h4>
                  <p
                    className="text-sm md:text-[18px]"
                    style={{ wordBreak: "break-word" }}
                  >
                    sales@greenwayproduct.com
                  </p>
                  <p className="text-sm md:text-[18px]">+92 3011143779</p>
                  <p className="text-sm md:text-[18px]">
                    16 km Raiwind Rd, Kot Araian
                  </p>
                  <p className="text-sm md:text-[18px]">
                    Lahore, Pakistan
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium inline-block border-b-2 border-[#58addc] md:mb-1">
                    Dubai Office
                  </h4>
                  <p
                    className="text-sm md:text-[18px]"
                    style={{ wordBreak: "break-word" }}
                  >
                    globalsales@greenwayproduct.com
                  </p>
                  <p className="text-sm md:text-[18px]">+971 50 457 5896</p>
                  <p className="text-sm md:text-[18px]">
                    Meydan Grandstand, 6th Fl, Meydan Rd
                  </p><p className="text-sm md:text-[18px]">
                    Nad Al Sheba, Dubai, U.A.E.                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-primary py-5">
        <div className="container mx-auto px-8 flex flex-col sm:flex-row justify-between items-center sm:text-md text-md lg:text-[20px]">
          <p className="font-medium">
            &copy; 2024 Greenway. All Rights Reserved.
          </p>
          <p className="font-medium px-4">Powered by Digital Stationz</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
