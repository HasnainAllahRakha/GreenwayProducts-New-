import React from "react";
import PakistanOffice from "/User/Contact_Us/Location/PakistanOffice.png";
import DubaiOffice from "/User/Contact_Us/Location/DubaiOffice.png";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const ContactLocation = () => {
  return (
    <div className="isolate_container space-y-24">
      <h1 className="text-center heading font-black">OUR LOCATIONS</h1>
      <div className="flex container_difference flex-col lg:flex-row ">
        {/* Pakistan Office */}
        <div className="flex flex-col md:flex-row   items-center w-full lg:w-1/2 justify-between container_difference">
          <div className="md:w-1/2 h-full">
            <img
              src={PakistanOffice}
              alt="Pakistan Office"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center space-y-2 md:w-1/2 h-full">
            <h2 className="subheading2 font-black inline-block border-b-[3px] border-primary text-center md:text-left">
              Pakistan Office
            </h2>
            
            <div className="flex">
            <FaEnvelope className="mr-3 w-5 h-5 text-primary" />
             
            <a href="mailto:sales@greenwayproduct.com "style={{wordBreak:"break-word"}}>
            sales@greenwayproduct.com
              </a>
              
            </div>



            <div className="flex">
            <FaPhoneAlt className="mr-2 w-5 h-5 text-primary" />
             
            <a href="tel:+923011143779">+92 301-1143779</a>
              
            </div>

            <div className="flex">
            <FaWhatsapp className="mr-2 w-5 h-5 text-primary" />
             
              <a
                href="https://wa.me/+923011143779"
                target="_blank"
                rel="noopener noreferrer"
              >
                +92 301-1143779
              </a>
              
            </div>





            <div className="flex">
              <FaMapMarkerAlt className="mr-4 w-5 h-6 text-primary" />
              <p className="flex-wrap">
              16 km Raiwind Rd, Kot Araian, Lahore, Punjab
              </p>
            </div>
            
          </div>
        </div>

        {/* Dubai Office */}
        <div className="flex flex-col md:flex-row   items-center w-full lg:w-1/2 justify-between container_difference">
          <div className="md:w-1/2 h-full">
            <img
              src={DubaiOffice}
              alt="Dubai Office"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center space-y-2 md:w-1/2 h-full">
            <h2 className="subheading2 font-black inline-block border-b-[3px] border-primary text-center md:text-left">
              UAE Office
            </h2>
            
            <div className="flex">
            <FaEnvelope className="mr-3 w-5 h-5 text-primary" />
             
            <a href="mailto:globalsales@greenwayproduct.com" style={{wordBreak:"break-word"}}>
                globalsales@greenwayproduct.com
              </a>
              
            </div>



            <div className="flex">
            <FaPhoneAlt className="mr-2 w-5 h-5 text-primary" />
             
            <a href="tel:+971586790935">+971 58 679 0935</a>
              
            </div>

            <div className="flex">
            <FaWhatsapp className="mr-2 w-5 h-5 text-primary" />
             
              <a
                href="https://wa.me/971586790935"
                target="_blank"
                rel="noopener noreferrer"
              >
                +971 58 679 0935
              </a>
              
            </div>





           

            
            <div className="flex">
              <FaMapMarkerAlt className="mr-4 w-5 lg:w-6 h-6 text-primary" />
              <p className="flex-wrap">
              Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactLocation;
