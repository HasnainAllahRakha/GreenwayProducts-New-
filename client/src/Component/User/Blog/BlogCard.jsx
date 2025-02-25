import React from "react";
import { useNavigate } from "react-router-dom";
import noimage from "/Common/noimage.png";

const BlogCard = ({
	image = noimage,
	heading = "",
	description = "",
	blogId = "",
}) => {
	const navigate = useNavigate();

	const handleNavigate = () => {
		navigate(`/single-blog/${blogId}`);
	};

	const handleImageError = (e) => {
		e.target.src = noimage;
	};

	return (
		<div className="relative flex flex-col sm:flex-row border border-gray-300 bg-white rounded-lg shadow-md w-full sm:h-[250px] h-[350px] overflow-hidden">
			<button
				onClick={handleNavigate}
				className="absolute bottom-2 right-2 button-gradient  hover:reverse-button-gradient text-white px-3 py-1 rounded-md z-10"
			>
				Read More
			</button>

			{/* Image container */}
			<div className="w-full sm:w-36 md:w-44 lg:w-56 h-[220px] sm:h-full flex-shrink-0">
				<img
					src={image}
					alt={heading || "Blog post image"}
					onError={handleImageError}
					className="w-full h-full object-cover"
				/>
			</div>

			{/* Content container with improved text wrapping */}
			<div className="flex-1 flex flex-col justify-start p-3 text-text min-w-0">
				<h2 className="content font-semibold content mb-1 line-clamp-1 break-words overflow-wrap-anywhere">
					{heading}
				</h2>
				<p className="content line-clamp-2 sm:line-clamp-3 md:line-clamp-4 break-words overflow-wrap-anywhere">
					{description}
				</p>
			</div>
		</div>
	);
};

export default BlogCard;
