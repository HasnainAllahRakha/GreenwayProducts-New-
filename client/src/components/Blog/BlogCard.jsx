import React from "react";
import { useNavigate } from "react-router-dom";

const BlogCard = ({
	image = "",
	heading = "",
	description = "",
	blogId = "",
}) => {
	const navigate = useNavigate();

	const handleNavigate = () => {
		navigate(`/single-blog/${blogId}`);
	};
	return (
		<div className="card flex flex-col lg:flex-row h-auto border border-text-3 bg-base-100 rounded-sm shadow-md mx-2 my-4 lg:mx-4">
			{/* Button to Navigate to Single Blog */}
			<button
				onClick={handleNavigate}
				className="absolute top-2 right-2 bg-primary hover:bg-text font-regular text-white px-3 py-1 rounded"
			>
				Read More
			</button>

			{/* Image Section */}
			<figure className="w-full lg:w-1/2 h-32 lg:h-full">
				{" "}
				{/* Reduced height */}
				<img
					src={image}
					alt="Blog"
					className="object-contain rounded-t-sm lg:rounded-none lg:rounded-l-sm"
				/>
			</figure>

			{/* Content Section */}
			<div className="card-body w-full lg:w-1/2 flex flex-col justify-center p-4 text-text font-regular py-4 text-wrap break-words">
				<h2 className="font-medium text-lg lg:text-xl mb-2 break-words">
					{heading}
				</h2>
				<p className="text-sm text-wrap break-words">{description}</p>
			</div>
		</div>
	);
};

export default BlogCard;
