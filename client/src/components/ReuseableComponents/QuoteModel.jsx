import React from "react";

const QuoteModal = ({ setIsModalOpen }) => {
  return (
    <div>
      {/* Dark background overlay */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40"></div>

      {/* Modal content */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center shadow-lg"
        style={{ boxShadow: "0px 4px 15px rgba(0, 0, 0, 1)" }}
      >
        <div className="bg-white p-6 rounded-lg w-full max-w-lg">
          {/* Form inside modal */}
          <div className="w-full mb-2">
            <div className="bg-white rounded-lg">
              <h1 className="text-[32px] font-bold mb-10">GET FREE QUOTE</h1>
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
                <div className="flex justify-center items-center">
                  <button
                    type="submit"
                    className="bg-primary text-white py-2 px-6 rounded lg:w-2/4"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;
