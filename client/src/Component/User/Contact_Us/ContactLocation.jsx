import React from "react";
import PakistanOffice from "/User/Contact_Us/Location/PakistanOffice.png";
import DubaiOffice from "/User/Contact_Us/Location/DubaiOffice.png";
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactLocation = () => {
  return (
    <div className="container mx-auto px-4 pt-4 pb-10">
      <h1 className="text-[36px] md:text-[48px] font-bold text-center mb-8">
        OUR LOCATIONS
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pakistan Office */}
        <div className="flex flex-col items-center w-full h-full">
          <div className="w-full aspect-square">
            <img
              src={PakistanOffice}
              alt="Pakistan Office"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="bg-[#edf8ff] p-4 md:p-6 rounded-lg shadow mt-4 w-full flex-1">
            <h2 className="text-[20px] md:text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc]">
              Pakistan Office
            </h2>
            <div className="space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaEnvelope className="mr-2 text-[#58addc]" />
                  <a href="mailto:sales@greenwayproduct.com">sales@greenwayproduct.com</a>
                </p>
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaPhoneAlt className="mr-2 text-[#58addc]" />
                  <a href="tel:+923011143779">+92 301-1143779</a>
                </p>
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaWhatsapp className="mr-2 text-[#25D366]" />
                  <a href="tel:+923011143779">+92 301-1143779</a>
                </p>
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaMapMarkerAlt className="mr-2 text-[#58addc]" />
                  16 km Raiwind Rd, Kot Araian, Lahore, Punjab
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* Dubai Office */}
        <div className="flex flex-col items-center w-full h-full">
          <div className="w-full aspect-square">
            <img
              src={DubaiOffice}
              alt="Dubai Office"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="bg-[#edf8ff] p-4 md:p-6 rounded-lg shadow mt-4 w-full flex-1">
            <h2 className="text-[20px] md:text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc]">
              Dubai Office
            </h2>
            <div className="space-y-2 h-full flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaEnvelope className="mr-2 text-[#58addc]" />
                  <a href="mailto:globalsales@greenwayproduct.com">globalsales@greenwayproduct.com</a>
                </p>
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaPhoneAlt className="mr-2 text-[#58addc]" />
                  {/* <a href="tel:+971504575896">+971 50 457 5896</a> */}
                  <a href="tel:+971586790935">+971 58 679 0935</a>

                </p>
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaWhatsapp className="mr-2 text-[#25D366]" />
                  <a
                    href="https://wa.me/971586790935"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +971 58 679 0935
                  </a>
                </p>
                <p className="text-[16px] md:text-[18px] font-medium flex items-center">
                  <FaMapMarkerAlt className="mr-2 text-[#58addc]" />
                  Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, Dubai, U.A.E.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactLocation;
