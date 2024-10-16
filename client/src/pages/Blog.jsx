import React from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import machine from "../assets/machine.png";
import BlogCard from "../components/Blog/BlogCard";
import Blog1 from "../assets/Blog1.png";
import Blog2 from "../assets/Blog2.png";
import Blog3 from "../assets/Blog3.png";
import Blog4 from "../assets/Blog4.png";

const Blog = () => {
	const blogs = [];
	return (
		<>
			<TopContent
				headingText={"Blog"}
				breadcrumbText={"Home/Blog"}
				backgroundImage={machine}
			/>
			<BlogCard
				image={Blog1}
				heading="Top Quality Cleaning Products"
				description="Discover the best cleaning products in our latest blog post."
			/>
		</>
	);
};

export default Blog;
