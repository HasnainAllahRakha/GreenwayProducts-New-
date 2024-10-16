import React from "react";

const SearchBarNew = ({ placeholder, onSearch, className, ...rest }) => {
	const handleSubmit = (e) => {
		e.preventDefault();
		const searchTerm = e.target.elements.search.value;
		if (onSearch) {
			onSearch(searchTerm);
		}
		e.target.reset(); // Reset the form after submission
	};

	return (
		<form onSubmit={handleSubmit} className="flex">
			<input
				type="text"
				name="search"
				placeholder={placeholder}
				className={`w-full h-[37px] px-2 py-2 text-text font-medium bg-white border border-primary rounded-l-md ${className}`} // Add className here
			/>
			<button
				type="submit"
				className="w-[57px] h-[37px] px-2 py-3 bg-primary border border-primary rounded-r-md hover:bg-primary focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 16 16"
					fill="currentColor"
					className="h-4 w-4 text-white"
				>
					<path
						fillRule="evenodd"
						d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
						clipRule="evenodd"
					/>
				</svg>
			</button>
		</form>
	);
};

export default SearchBarNew;
