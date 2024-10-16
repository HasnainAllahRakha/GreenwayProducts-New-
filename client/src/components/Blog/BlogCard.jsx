import React from "react";

const BlogCard = ({ image = "", heading = "", description = "" }) => {
	return (
		<div className="card flex flex-col lg:flex-row h-auto lg:h-[200px] border border-text-3 bg-base-100 rounded-sm shadow-md mx-2 my-4 lg:mx-4">
			{/* Image Section */}
			<figure className="w-full lg:w-1/2 h-32 lg:h-full">
				{" "}
				{/* Reduced height */}
				<img
					src={image}
					alt="Blog"
					className="w-full h-full object-cover rounded-t-sm lg:rounded-none lg:rounded-l-sm"
				/>
			</figure>

			{/* Content Section */}
			<div className="card-body w-full lg:w-1/2 flex flex-col justify-center p-4 text-text font-regular">
				<h2 className="font-medium text-lg lg:text-xl mb-2">{heading}</h2>
				<p className="text-sm">{description}</p>
			</div>
		</div>
	);
};

export default BlogCard;
