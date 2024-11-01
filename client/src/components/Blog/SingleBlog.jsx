import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { baseUrl } from "../../Urls";
import noimage from "../../assets/noimage.png"; // Import default image

const SingleBlog = () => {
	const { blogId } = useParams();
	const [blogData, setBlogData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [imageLoaded, setImageLoaded] = useState(false);

	useEffect(() => {
		const fetchBlogData = async () => {
			try {
				const response = await fetch(
					`https://greenway-backend.onrender.com/api/v1/blog/${blogId}`
				);
				if (!response.ok) {
					throw new Error("Failed to fetch blog data");
				}
				const data = await response.json();
				setBlogData(data.data);
			} catch (err) {
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};

		fetchBlogData();
	}, [blogId]);

	const calculateReadingTime = (content) => {
		const words = content?.split(/\s+/).length || 0;
		return Math.ceil(words / 200);
	};

	const handleImageError = (e) => {
		e.target.src = noimage;
		setImageLoaded(true);
	};

	if (loading) {
		return (
			<div className="max-w-4xl mx-auto p-6 space-y-4">
				<div className="h-8 bg-gray-200 rounded-md w-3/4 animate-pulse"></div>
				<div className="h-64 bg-gray-200 rounded-lg w-full animate-pulse"></div>
				<div className="space-y-2">
					<div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
					<div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
					<div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="max-w-4xl mx-auto m-6 p-4 bg-red-50 border border-red-200 rounded-lg">
				<h3 className="text-lg font-semibold text-red-800 mb-2">Error</h3>
				<p className="text-red-600">{error}</p>
			</div>
		);
	}

	if (!blogData) return null;

	return (
		<div className="max-w-4xl mx-auto p-6 overflow-hidden">
			<h1 className="text-4xl font-bold mb-6 break-words overflow-wrap-anywhere">
				{blogData.title}
			</h1>

			<div className="flex flex-wrap items-center gap-6 mb-8">
				<div className="flex items-center gap-2 min-w-0">
					<div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
						{blogData.author?.avatar ? (
							<img
								src={blogData.author.avatar}
								alt={blogData.author.name}
								className="w-full h-full object-cover"
								onError={handleImageError}
							/>
						) : (
							<div className="w-full h-full flex items-center justify-center bg-blue-500 text-white">
								{blogData.author?.name?.charAt(0) || "?"}
							</div>
						)}
					</div>
					<div className="min-w-0">
						<p className="font-medium break-words overflow-wrap-anywhere">
							{blogData.author?.name}
						</p>
						<div className="flex items-center gap-2 text-sm text-gray-500">
							<span className="whitespace-nowrap">
								{new Date(blogData.createdAt).toLocaleDateString()}
							</span>
						</div>
					</div>
				</div>
				<div className="flex items-center gap-2 text-sm text-gray-500">
					<span className="whitespace-nowrap">
						{calculateReadingTime(blogData.content)} min read
					</span>
				</div>
			</div>

			{/* Responsive Featured Image */}
			<div className="relative mb-8 rounded-lg overflow-hidden shadow-lg bg-gray-100">
				<div className="w-full aspect-[16/9]">
					{!imageLoaded && (
						<div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse">
							<div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
						</div>
					)}
					<img
						src={blogData.image ? `${baseUrl}${blogData.image}` : noimage}
						alt={blogData.title}
						className={`w-full h-full object-contain ${
							imageLoaded ? "opacity-100" : "opacity-0"
						} transition-opacity duration-300`}
						onLoad={() => setImageLoaded(true)}
						onError={handleImageError}
					/>
				</div>
			</div>

			<div className="mb-8">
				{blogData.content.split("\n").map((paragraph, index) => (
					<p
						key={index}
						className="mb-4 leading-relaxed text-gray-700 text-lg break-words overflow-wrap-anywhere"
					>
						{paragraph}
					</p>
				))}
			</div>
		</div>
	);
};

export default SingleBlog;
