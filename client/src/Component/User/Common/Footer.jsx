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
        <div className="flex w-full flex-col gap-7">
          <div className="flex-col flex md:flex-row   w-full ">
            <div className="w-full flex-col  md:flex-row  space-y-6 ">
              <div className="w-full flex justify-center items-center">
                <img
                  src={footerLogo}
                  alt="Greenway Products"
                  className="w-auto h-20 object-cover" // Added width classes for logo size control
                />
              </div>
              <p className="  content text-justify justify-center">
                We specialize in crafting high-quality cleaning products
                designed to deliver innovation, efficiency, and reliability. Our
                advanced, eco-friendly solutions effectively tackle even the
                toughest cleaning challenges, ensuring safe and powerful results
                for homes, businesses, and industries alike. With a steadfast
                commitment to excellence, we continuously develop cutting-edge
                formulations that not only enhance cleanliness but also
                contribute to a healthier, more sustainable environment you can
                trust.
              </p>
            </div>
          </div>
          <div className="flex flex-col md:flex-row   w-full   justify-between  items-start space-y-6 md:space-y-0 ">
            {/* Menu Section */}

            <div className="flex-col md:flex space-y-4 hidden content   ">
              <h4 className="subheading1 inline-block border-b-2 border-primary md:mb-1 ">
                Main Menu
              </h4>
              <Link to="/about" onClick={() => handleClick("/aboutus")}>
                About
              </Link>
              <Link to="/products" onClick={() => handleClick("/products")}>
                Products
              </Link>
              <Link to="/blogs" onClick={() => handleClick("/blog")}>
                Blogs
              </Link>
              <Link to="/exhibition" onClick={() => handleClick("/exhibition")}>
                Exhibition
              </Link>
            </div>

            {/* Pakistan Office */}
            <div className="flex-col flex space-y-4  ">
              <h4 className="subheading1 inline-block border-b-2 border-primary md:mb-1 ">
                Pakistan Office
              </h4>
              <p className="content" style={{ wordBreak: "break-word" }}>
                sales@greenwayproduct.com
              </p>
              <p className="content">+92 3011143779</p>
              <p className="content">16 km Raiwind Rd, Kot Araian</p>
              <p className="content">Lahore, Pakistan</p>
            </div>

            {/* Dubai Office */}
            <div className="flex-col space-y-4 flex">
              <h4 className="subheading1 inline-block border-b-2 border-primary md:mb-1">
                UAE Office
              </h4>
              <p className="content" style={{ wordBreak: "break-word" }}>
                globalsales@greenwayproduct.com
              </p>
              <p className="content">+971 58 679 0935</p>

              <p className="content">
                Meydan Grandstand, 6th Floor, Meydan Road,
              </p>
              <p className="content">Nad Al Sheba, Dubai</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 isolate_bars">
        <div className="flex flex-col-reverse md:flex-row justify-between items-center">
          <p className="content">&copy; 2024 Greenway. All Rights Reserved.</p>
          <p className="content">Powered by Digital Stationz</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
