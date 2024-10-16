import React from "react";

const BlogCard = ({ image = "", heading = "", description = "" }) => {
	return (
		<div className="card lg:card-side h-[230px] border border-text-1 bg-base-100 rounded-sm shadow-md mx-10 my-10">
			<figure className="w-1/2">
				<img src={image} alt="Blog" className="object-contain" />
			</figure>
			<div className="card-body w-1/2 text-text font-regular">
				<h2 className="font-medium">{heading}</h2>
				<p>{description}</p>
			</div>
		</div>
	);
};

export default BlogCard;
