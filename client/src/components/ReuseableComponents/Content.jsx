import React from "react";

const Content = ({ items, image1, image2 }) => {
	return (
		<div className="container mx-auto px-12 py-12">
			<div className="flex flex-col lg:flex-row items-center mb-20 gap-8">
				<div className="lg:w-1/2 md:h-[500px] sm:h-auto  overflow-hidden rounded-lg shadow-lg flex justify-center">
					<img
						src={image1}
						alt="Factory interior"
						className="w-full rounded-lg"
					/>
				</div>
				<div className="lg:w-1/2 flex flex-col justify-center h-full md:ml-10 sm:ml-0">
					<h2 className="text-4xl  mb-4 text-center md:text-left font-bold md:text-[46px] leading-snug">
						{items[0].heading1}
						<span className="bg-sky-400 text-white px-2">
							{items[0].heading2}
						</span>
					</h2>
					<p className="text-text leading-relaxed text-center md:text-justify md:text-[20px] font-regular mt-10">
						{items[0].text}
					</p>
				</div>
			</div>
			{items[1] && (
				<div
					className={`flex flex-col lg:flex-row items-center mb-8 gap-8 ${
						items.display ? items.display : ""
					}`}
				>
					<div className="lg:w-1/2 flex flex-col justify-center h-full md:mr-10  sm:ml-0">
						<h2 className="text-4xl  mb-4 text-center md:text-left font-bold md:text-[46px] leading-snug">
							{items[1].heading1}
							<span className="bg-sky-400 text-white px-2">
								{items[1].heading2}
							</span>
						</h2>
						<p className="text-text leading-relaxed text-center md:text-justify md:text-[20px] font-regular mt-10">
							{items[1].text}
						</p>
					</div>
					<div className="lg:w-1/2 md:h-[500px] sm:h-auto overflow-hidden rounded-lg shadow-lg flex justify-center ">
						<img
							src={image2}
							alt="Cleaning in action"
							className="w-full rounded-lg"
						/>
					</div>
				</div>
			)}
		</div>
	);
};

export default Content;
