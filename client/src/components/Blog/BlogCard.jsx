import React from "react";
import Hero1 from "../../assets/Hero1.png";

const BlogCard = () => {
	return (
		<>
			<div className="flex flex-row  min-w-sm h-40 mx-20 my-20 border shadow-md">
				<img src={Hero1} alt="" className="w-1/2" />
				<div className=" text-left font-regular w-1/2 px-2">
					<h1 className="font-medium">
						Environment Friendly Cleaning Products
					</h1>
					<p className="min-w-sm min-h-screen">
						Environment-Friendly Cleaning Products always play a vital role in
						our society. Greenway Products is a company that is taking care of
						the environment by manufacturing environmentally friendly chemical
						products
					</p>
				</div>
			</div>
		</>
	);
};

export default BlogCard;
