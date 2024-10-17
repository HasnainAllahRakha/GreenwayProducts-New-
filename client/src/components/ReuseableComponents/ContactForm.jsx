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
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-5/6 bg-[#323232] text-white py-6 z-10"
        style={{ marginTop: "-120px" }}
      >
        <div className="container md:mx-auto flex justify-around items-center flex-row w-full gap-4 md:gap-0 md:px-8">
          {/* Item 1 */}
          <div className="text-center flex flex-col items-center mb-4">
            <div className="w-10 h-10 sm:w-20 sm:h-20 mx-auto mb-2">
              <img src={smallFactory} alt="Factory" />
            </div>
            <p className="text-[8px] md:text-[16px] font-bold">
              STATE-OF-THE-ART
            </p>
            <p className="text-[8px] md:text-[16px] font-bold">PRODUCTION</p>
          </div>

          {/* Item 2 */}
          <div className="text-center flex flex-col items-center mb-4">
            <div className="w-10 h-10 sm:w-20 sm:h-20 mx-auto mb-2">
              <img src={achievement} alt="Achievement" />
            </div>
            <p className="text-[8px] md:text-[16px] font-bold">TRUSTED BY</p>
            <p className="text-[8px] md:text-[16px] font-bold">THOUSANDS</p>
          </div>

          {/* Item 3 */}
          <div className="text-center flex flex-col items-center mb-4">
            <div className="w-10 h-10 sm:w-20 sm:h-20 mx-auto mb-2">
              <img src={trust} alt="Quality Assurance" />
            </div>
            <p className="text-[8px] md:text-[16px] font-bold">
              QUALITY ASSURANCE
            </p>
            <p className="text-[8px] md:text-[16px] font-bold">GUARANTEED</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:py-12 flex flex-wrap items-center min-h-screen">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0 flex flex-col justify-center">
          <h2 className="text-[48px] font-bold mb-4 mt-[100px] lg:mt-0 md:text-start text-center">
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

        <div className="w-full lg:w-1/2 mb-2">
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
