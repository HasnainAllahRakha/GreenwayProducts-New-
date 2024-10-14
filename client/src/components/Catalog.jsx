import React from "react";

<<<<<<< HEAD
const catalog = () => {
  return (
    <div className="bg-white flex flex-col items-center justify-center p-4 mt-[60px] mb-[60px]">
      <h1 className="text-[23px] font-bold mb-8 text-center">
        DOWNLOAD OUR CATALOG
      </h1>

      <form className="w-full max-w-lg flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="Email"
          className="flex-grow p-3 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-1/2"
          required
        />

        <button
          type="submit"
          className="bg-cyan text-white px-6 py-3 rounded-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-colors duration-300 sm:w-auto w-full"
        >
          SEND ME
        </button>
      </form>

      {/* {showScrollButton && (
            // <button
            //   onClick={scrollToTop}
            //   className="fixed bottom-8 right-8 bg-sky-400 text-white p-4 rounded-full shadow-lg hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-colors duration-300"
            //   aria-label="Scroll to top"
            // >
            //   <ChevronUp size={24} />
            // </button>
          )} */}
    </div>
  );
};

export default catalog;
=======
const Catalog = () => {
	return (
		<div className="bg-white flex flex-col items-center justify-center p-4 mt-[60px] mb-[60px]">
			<h1 className="text-[23px] font-bold mb-8 text-center">
				DOWNLOAD OUR CATALOG
			</h1>

			<form className="w-full max-w-lg flex flex-col sm:flex-row gap-4">
				<input
					type="email"
					placeholder="Email"
					className="flex-grow p-3 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-1/2"
					required
				/>

				<button
					type="submit"
					className="bg-primary text-white px-6 py-3 rounded-md hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-colors duration-300 sm:w-auto w-full"
				>
					SEND ME
				</button>
			</form>

			{/* {showScrollButton && (
          // <button
          //   onClick={scrollToTop}
          //   className="fixed bottom-8 right-8 bg-sky-400 text-white p-4 rounded-full shadow-lg hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-400 transition-colors duration-300"
          //   aria-label="Scroll to top"
          // >
          //   <ChevronUp size={24} />
          // </button>
        )} */}
		</div>
	);
};

export default Catalog;
>>>>>>> 1981b921448b5ead2eb39898c52f548867ffb7b4
