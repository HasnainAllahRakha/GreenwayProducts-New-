import React from "react";
import PakistanOffice from "../../assets/PakistanOffice.png";
import DubaiOffice from "../../assets/DubaiOffice.png";

const ContactLocation = () => {
  return (
    <div className="container mx-auto px-4 pt-4 pb-10">
      <h1 className="text-[36px] md:text-[48px] font-bold text-center mb-8">
        OUR LOCATIONS
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pakistan Office */}
        <div className="flex flex-col items-center w-full">
          <div className="w-full aspect-square">
            <img
              src={PakistanOffice}
              alt="Pakistan Office"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="bg-[#edf8ff] p-4 md:p-6 rounded-lg shadow mt-4 w-full">
            <h2 className="text-[20px] md:text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc]">
              Pakistan Office
            </h2>
            <div className="space-y-2">
              <p className="text-[16px] md:text-[18px] font-medium overflow-hidden text-ellipsis break-words">
                sales@greenwayproduct.com
              </p>
              <p className="text-[16px] md:text-[18px] font-medium">
                +92 301-1143779
              </p>
              <p className="text-[16px] md:text-[18px] font-medium">
                16 km Raiwind Rd, Kot Araian, Lahore, Punjab
              </p>
            </div>
          </div>
        </div>

        {/* Dubai Office */}
        <div className="flex flex-col items-center w-full">
          <div className="w-full aspect-square">
            <img
              src={DubaiOffice}
              alt="Dubai Office"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="bg-[#edf8ff] p-4 md:p-6 rounded-lg shadow mt-4 w-full">
            <h2 className="text-[20px] md:text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc]">
              Dubai Office
            </h2>
            <div className="space-y-2">
              <p className="text-[16px] md:text-[18px] font-medium overflow-hidden text-ellipsis break-words">
                globalsales@greenwayproduct.com
              </p>
              <p className="text-[16px] md:text-[18px] font-medium">
                +97 1586790935
              </p>
              <p className="text-[16px] md:text-[18px] font-medium">
                Al Fattan Downtown Towers Dubai, UAE
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactLocation;
