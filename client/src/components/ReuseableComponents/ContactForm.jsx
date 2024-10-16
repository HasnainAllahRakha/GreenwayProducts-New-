import React from "react";
import Form from "../../assets/Form.png";
import achievement from "../../assets/achievement.png";
import smallFactory from "../../assets/smallFactory.png";
import trust from "../../assets/trust.png";

const ContactForm = () => {
  return (
    <div
      className="relative mt-[100px]"
      style={{
        backgroundImage: `url(${Form})`,
      }}
    >
      <div
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#323232] text-white py-6 z-10"
        style={{ marginTop: "-120px" }}
      >
        <div className="container mx-3 md:mx-auto flex justify-between items-center flex-row w-4/5 gap-6 md:gap-0 md:px-4 ">
          <div className="text-center">
            <div className="w-10 h-10 md:w-20 md:h-20 mx-auto mb-2 ">
              <img src={smallFactory} />
            </div>
            <p className="text-[10px] md:text-[20px] font-bold">
              STATE-OF-THE-ART
            </p>
            <p className="text-[10px] md:text-[20px] font-bold">PRODUCTION</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 lg:w-20 lg:h-20 mx-auto mb-2">
              <img src={achievement} />
            </div>
            <p className="text-[10px] md:text-[20px] font-bold">TRUSTED BY</p>
            <p className=" text-[10px] md:text-[20px] font-bold">THOUSANDS</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 lg:w-20 lg:h-20 mx-auto mb-2">
              <img src={trust} />
            </div>
            <p className="text-[10px] md:text-[20px] font-bold">
              QUALITY ASSURANCE
            </p>
            <p className="text-[10px] md:text-[20px] font-bold">GUARANTEED</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-24 flex flex-wrap items-center min-h-screen">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0 flex flex-col justify-center">
          <h2 className="text-[48px] font-bold mb-4 mt-[300px] lg:mt-0 md:text-start text-center">
            GET FREE QUOTE
          </h2>
          <p className="text-[20px] md:text-start text-center">
            we take pride in manufacturing our own high-quality cleaning
            products. whether you need specific quantities, custom orders, or
            bulk purchases, we're here to cater to your needs. fill out the form
            below to request a personalized quote, and let us help you find the
            perfect cleaning solutions for your business or home.
          </p>
        </div>

        <div className="w-full lg:w-1/2">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <form>
              <div className="mb-4">
                <select className="w-full p-2 border border-1 border-black rounded bg-white">
                  <option>Select Product</option>
                </select>
              </div>
              <div className="flex mb-4 space-x-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-1/2 p-2 border rounded border-1 border-black placeholder-black"
                />
                <input
                  type="tel"
                  placeholder="Phone No"
                  className="w-1/2 p-2 border border-1 border-black rounded placeholder-black"
                />
              </div>
              <div className="mb-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-2 border border-1 border-black rounded placeholder-black"
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Address"
                  className="w-full p-2 border border-1 border-black rounded placeholder-black"
                />
              </div>
              <div className="mb-4">
                <textarea
                  placeholder="Message.."
                  rows={4}
                  className="w-full p-2 border border-1 border-black rounded placeholder-black"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-primary text-white py-2 px-6 rounded lg:w-2/4"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
