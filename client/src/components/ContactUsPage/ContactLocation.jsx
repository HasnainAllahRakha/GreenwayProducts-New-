import React from 'react';
import PakistanOffice from "../../assets/PakistanOffice.png";
import DubaiOffice from "../../assets/DubaiOffice.png";


const ContactLocation = () => {
  return (
    <div className="container mx-auto px-4 py-8">
  <h1 className="text-[36px] md:text-[48px] font-bold text-center mb-8">OUR LOCATIONS</h1>

  <div className="grid md:grid-cols-2">
    <div className="flex flex-col items-center w-full">
      <div className="aspect-square flex justify-center w-full">
        <img 
          src={PakistanOffice} 
          alt="Pakistan Office" 
          className="md:w-11/12 object-cover rounded-lg shadow-lg"
        />
      </div>
      <div className="bg-[#edf8ff] p-4 md:p-6 rounded-lg shadow mt-4 w-full md:w-11/12 overflow-hidden">
        <h2 className="text-[20px] md:text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc] break-words">
          Pakistan Office
        </h2>
        <p className="mb-1 text-[16px] md:text-[18px] font-medium break-words">
          sales@greenwayproduct.com
        </p>
        <p className="mb-1 text-[16px] md:text-[18px] font-medium break-words">
          +92 301-1143779
        </p>
        <p className="text-[16px] md:text-[18px] font-medium break-words">
          16 km Raiwind Rd, Kot Araian, Lahore, Punjab
        </p>
      </div>
    </div>

    <div className="flex flex-col items-center w-full mt-3 md:mt-0">
      <div className="aspect-square flex justify-center w-full">
        <img 
          src={DubaiOffice} 
          alt="Dubai Office" 
          className="w-full md:w-11/12 object-cover rounded-lg shadow-lg"
        />
      </div>
      <div className="bg-[#edf8ff] p-4 md:p-6 rounded-lg shadow mt-4 w-full md:w-11/12 overflow-hidden">
        <h2 className="text-[20px] md:text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc] break-words">
          Dubai Office
        </h2>
        <p className="mb-1 text-[16px] md:text-[18px] font-medium break-words">
          globalsales@greenwayproduct.com
        </p>
        <p className="mb-1 text-[16px] md:text-[18px] font-medium break-words">
          +97 1586790935
        </p>
        <p className="text-[16px] md:text-[18px] font-medium break-words">
          Al Fattan Downtown Towers Dubai, UAE
        </p>
      </div>
    </div>
  </div>
</div>

  
  
  );
};

export default ContactLocation;