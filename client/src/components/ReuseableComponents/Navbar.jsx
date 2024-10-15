import React, { useState } from "react";
import logo from "../../assets/logo.png";
import bgHeader from "../../assets/bgHeader.png";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
	const [activeLink, setActiveLink] = useState("");
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const navigate = useNavigate();

	const SearchIcon = () => (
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
	);

	const handleClick = (link) => {
		setActiveLink(link);
		navigate(link); // Navigate to the respective route
		setIsDropdownOpen(false);
	};

	return (
		<>
			<div
				className="bg-grey w-full h-10 bg-cover bg-center flex items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20"
				style={{ backgroundImage: `url(${bgHeader})` }}
			>
				<h1 className="font-medium text-sm sm:text-md text-white truncate">
					sales@greenwayproduct.com
				</h1>
				<div className="flex space-x-2 sm:space-x-4 pr-2 sm:pr-6">
					<a href="https://instagram.com" target="_blank" rel="noreferrer">
						<img
							src="/path-to-instagram-icon.png"
							alt="Instagram"
							className="h-4 w-4 sm:h-5 sm:w-5"
						/>
					</a>
					<a href="https://facebook.com" target="_blank" rel="noreferrer">
						<img
							src="/path-to-facebook-icon.png"
							alt="Facebook"
							className="h-4 w-4 sm:h-5 sm:w-5"
						/>
					</a>
					<a href="https://linkedin.com" target="_blank" rel="noreferrer">
						<img
							src="/path-to-linkedin-icon.png"
							alt="LinkedIn"
							className="h-4 w-4 sm:h-5 sm:w-5"
						/>
					</a>
				</div>
			</div>

			<div className="navbar bg-base-100 px-4 lg:px-16 shadow-md">
				<div className="navbar-start">
					<Link className="text-xl" to="/">
						<img
							src={logo}
							alt="Logo"
							className="h-auto max-w-full sm:max-w-[150px] md:max-w-[200px] lg:max-w-[250px] object-contain"
						/>
					</Link>
				</div>

				{/* Dropdown button - Moved to the right side */}
				<div className="ml-auto lg:hidden relative">
					<div
						tabIndex={0}
						role="button"
						className="btn btn-ghost"
						onClick={() => setIsDropdownOpen(!isDropdownOpen)}
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							className="h-5 w-5"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="2"
								d="M4 6h16M4 12h8m-8 6h16"
							/>
						</svg>
					</div>

					{/* Dropdown menu for mobile view */}
					<ul
						tabIndex={0}
						className={`menu menu-sm absolute right-0 mt-2 bg-base-100 rounded-box shadow-lg w-52 p-2 transition-all duration-300 ease-in-out z-50 transform ${
							isDropdownOpen ? "translate-y-0" : "translate-y-[-20px] hidden"
						}`}
						style={{ top: "100%", left: "-150px" }}
					>
						<li>
							<Link to="/" onClick={() => handleClick("/")}>
								Home
							</Link>
						</li>
						<li>
							<Link to="/products" onClick={() => handleClick("/products")}>
								Products
							</Link>
						</li>
						<li>
							<Link to="/blog" onClick={() => handleClick("/blog")}>
								Blog
							</Link>
						</li>
						<li>
							<Link to="/aboutus" onClick={() => handleClick("/aboutus")}>
								About Us
							</Link>
						</li>
						<li>
							<Link to="/contactus" onClick={() => handleClick("/contactus")}>
								Contact
							</Link>
						</li>

						{/* Search bar inside dropdown on mobile */}
						<li className="mt-2">
							<input
								type="text"
								placeholder="Search"
								className="w-full px-2 py-1 text-text font-medium bg-white border border-primary rounded-md"
							/>
						</li>
						<li className="mt-1">
							<button
								type="submit"
								className="w-full py-1 bg-primary border border-primary rounded-md text-white flex items-center justify-center"
							>
								<SearchIcon />
							</button>
						</li>
					</ul>
				</div>

				{/* Center menu for larger screens */}
				<div className="navbar-center hidden lg:flex font-regular text-lg">
					<ul className="menu menu-horizontal space-x-3">
						<li>
							<Link
								className={`text-lg ${
									activeLink === "/"
										? "text-primary underline decoration-2 underline-offset-4 font-bold"
										: "text-black"
								} focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
								to="/"
								onClick={() => handleClick("/")}
							>
								Home
							</Link>
						</li>
						<li>
							<Link
								className={`text-lg ${
									activeLink === "/products"
										? "text-primary underline decoration-2 underline-offset-4 font-bold"
										: "text-black"
								} focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
								to="/products"
								onClick={() => handleClick("/products")}
							>
								Products
							</Link>
						</li>
						<li>
							<Link
								className={`text-lg ${
									activeLink === "/blog"
										? "text-primary underline decoration-2 underline-offset-4 font-bold"
										: "text-black"
								} focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
								to="/blog"
								onClick={() => handleClick("/blog")}
							>
								Blog
							</Link>
						</li>
						<li>
							<Link
								className={`text-lg ${
									activeLink === "/aboutus"
										? "text-primary underline decoration-2 underline-offset-4 font-bold"
										: "text-black"
								} focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
								to="/aboutus"
								onClick={() => handleClick("/aboutus")}
							>
								About
							</Link>
						</li>
						<li>
							<Link
								className={`text-lg ${
									activeLink === "/contactus"
										? "text-primary underline decoration-2 underline-offset-4 font-bold"
										: "text-black"
								} focus:text-primary focus:underline focus:decoration-2 focus:underline-offset-4`}
								to="/contactus"
								onClick={() => handleClick("/contactus")}
							>
								Contact
							</Link>
						</li>
					</ul>
				</div>

				{/* Search Bar for larger screens */}
				<div className="navbar-end hidden lg:flex">
					<input
						type="text"
						placeholder="Search"
						className="w-full max-w-[400px] h-[37px] px-2 py-2 text-text font-medium bg-white border border-primary rounded-l-md"
					/>

					<button
						type="submit"
						className="w-[57px] h-[37px] px-2 py-3 bg-primary border border-primary rounded-r-md hover:bg-primary focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center"
					>
						<SearchIcon />
					</button>
				</div>
			</div>
		</>
	);
};

export default Navbar;
