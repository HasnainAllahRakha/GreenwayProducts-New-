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
			<div className="w-full sm:w-36 md:w-44 lg:w-56 h-32 sm:h-full flex-shrink-0">
				<img src={image} alt={heading} className="w-full h-full object-cover" />
			</div>

			{/* Content container */}
			<div className="flex-1 flex flex-col justify-start p-3 text-text">
				<h2 className="font-medium text-sm sm:text-base mb-1 line-clamp-1 break-words">
					{heading}
				</h2>
				<p className="text-xs line-clamp-2 sm:line-clamp-3 md:line-clamp-4 text-text break-words">
					{description}
				</p>
			</div>
		</div>
	);
};

export default BlogCard;
