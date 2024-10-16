import React from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import machine from "../assets/machine.png";
import BlogCard from "../components/Blog/BlogCard";

const Blog = () => {
	return (
		<>
			<TopContent
				headingText={"Blog"}
				breadcrumbText={"Home/Blog"}
				backgroundImage={machine}
			/>
			<BlogCard />
		</>
	);
};

export default Blog;
