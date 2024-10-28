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
		<div className="relative flex flex-col sm:flex-row border border-gray-300 bg-white rounded-lg shadow-md w-full overflow-hidden">
			<button
				onClick={handleNavigate}
				className="absolute bottom-2 right-2 bg-primary hover:bg-text text-white px-3 py-1 rounded-md z-10"
			>
				Read More
			</button>

			{/* Image container */}
			<div className="w-full sm:w-48 md:w-56 lg:w-72 h-48 sm:h-full flex-shrink-0">
				<img src={image} alt={heading} className="w-full h-full object-cover" />
			</div>

			{/* Content container */}
			<div className="flex-1 flex flex-col justify-start p-4 text-text">
				<h2 className="font-medium text-base sm:text-lg mb-2 line-clamp-2 break-words">
					{heading}
				</h2>
				<p className="text-sm line-clamp-3 sm:line-clamp-4 md:line-clamp-5 text-text break-words">
					{description}
				</p>
			</div>
		</div>
	);
};

export default BlogCard;
