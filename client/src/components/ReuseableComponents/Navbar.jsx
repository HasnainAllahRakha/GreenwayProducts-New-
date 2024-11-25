import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import footerLogo from "../../assets/footerLogo.svg";
import bgHeader from "../../assets/bgHeader.png";

const Navbar = () => {
	const [activeLink, setActiveLink] = useState("");
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const navigate = useNavigate();

	const handleClick = (link) => {
		setActiveLink(link);
		navigate(link);
		setIsDropdownOpen(false);
	};

	return (
		<div className="w-full">
			{/* Container for consistent max-width */}
			<div className="max-w-7xl mx-auto">
				{/* Top bar */}
				<div
					className="w-full h-11 bg-cover bg-center flex items-center justify-between px-4 sm:px-6 lg:px-20"
					style={{ backgroundImage: `url(${bgHeader})` }}
				>
					<h1 className="font-medium text-sm sm:text-md text-white truncate">
						sales@greenwayproduct.com
					</h1>
					<div className="flex space-x-2 sm:space-x-4">
						<a
							href="https://www.instagram.com/greenwayproductspakistan"
							target="_blank"
							rel="noreferrer"
						>
							<div className="flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
								<FaInstagram />
							</div>
						</a>
						<a
							href="https://www.facebook.com/profile.php?id=100089571507582&sk=about"
							target="_blank"
							rel="noreferrer"
						>
							<div className="flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
								<FaFacebookF />
							</div>
						</a>
						<a
							href="https://www.linkedin.com/company/greenwayproductspakistan/"
							target="_blank"
							rel="noreferrer"
						>
							<div className="flex justify-center items-center h-6 w-6 sm:h-8 sm:w-8 bg-white rounded-full p-1 transition-transform duration-300 hover:scale-110">
								<FaLinkedinIn />
							</div>
						</a>
					</div>
				</div>

				{/* Main navigation */}
				<div className="navbar bg-base-100 px-4 lg:px-20 shadow-md">
					<div className="navbar-start">
						<Link className="text-xl" to="/">
							<img
								src={footerLogo}
								alt="Greenway Products"
								className="h-10 w-auto"
							/>
						</Link>
					</div>

					{/* Mobile menu button */}
					<div className="ml-auto lg:hidden relative">
						<button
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
						</button>

						{/* Mobile dropdown menu */}
						<ul
							className={`menu menu-sm absolute right-0 mt-2 bg-base-100 rounded-box shadow-lg w-52 p-2 transition-all duration-300 ease-in-out z-50 ${
								isDropdownOpen ? "block" : "hidden"
							}`}
							style={{ top: "100%", right: "0" }}
						>
							{[
								{ path: "/", label: "Home" },
								{ path: "/products", label: "Products" },
								{ path: "/blog", label: "Blog" },
								{ path: "/aboutus", label: "About Us" },
								{ path: "/contactus", label: "Contact" },
							].map((item) => (
								<li key={item.path}>
									<Link
										to={item.path}
										onClick={() => handleClick(item.path)}
										className={activeLink === item.path ? "text-primary" : ""}
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					{/* Desktop navigation */}
					<div className="navbar-center hidden lg:flex">
						<ul className="flex space-x-8">
							{[
								{ path: "/", label: "Home" },
								{ path: "/products", label: "Products" },
								{ path: "/blog", label: "Blog" },
								{ path: "/aboutus", label: "About Us" },
								{ path: "/contactus", label: "Contact" },
							].map((item) => (
								<li key={item.path}>
									<Link
										className={`text-lg ${
											activeLink === item.path
												? "text-primary underline decoration-2 underline-offset-4 font-bold"
												: "text-black"
										} hover:text-primary hover:underline hover:decoration-2 hover:underline-offset-4 transition-colors duration-200`}
										to={item.path}
										onClick={() => handleClick(item.path)}
									>
										{item.label}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
