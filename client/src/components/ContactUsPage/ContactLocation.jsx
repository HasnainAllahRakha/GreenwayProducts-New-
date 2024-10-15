import React from 'react';
import PakistanOffice from "../../assets/PakistanOffice.png";
import DubaiOffice from "../../assets/DubaiOffice.png";


const ContactLocation = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-[48px] font-bold text-center mb-8">OUR LOCATIONS</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="aspect-square">
            <img 
              src={PakistanOffice} 
              alt="Pakistan Office" 
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="bg-[#edf8ff] p-6 rounded-lg shadow">
            <h2 className="text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc] font-medium">Pakistan Office</h2>
            <p className="mb-1 text-[18px] font-medium">sales@greenwayproduct.com</p>
            <p className="mb-1 text-[18px] font-medium">+92 301-1143779</p>
            <p className='text-[18px] font-medium'>16 km Raiwind Rd, Kot Araian, Lahore, Punjab</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="aspect-square">
            <img 
              src={DubaiOffice} 
              alt="Dubai Office" 
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="bg-[#edf8ff] p-6 rounded-lg shadow">
            <h2 className="text-[24px] font-semibold mb-2 inline-block border-b-[2px] border-[#58addc] font-medium">Dubai Office</h2>
            <p className="mb-1 text-[18px] font-medium">globalsales@greenwayproduct.com</p>
            <p className="mb-1 text-[18px] font-medium">+97 1586790935</p>
            <p className='text-[18px] font-medium'>Al Fattan Downtown Towers Dubai, United Arab Emirates</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactLocation;