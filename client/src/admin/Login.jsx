import React, { useState } from "react";
import Logo from "../assets/Logo/Logo.svg";

import { Link } from "react-router-dom";
const Login = () => {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const handleLogin = (e) => {
		e.preventDefault();

		// Basic validation
		if (!email || !password) {
			alert("Please fill in both fields");
			return;
		}

		// This is where you will integrate your API call for login
		// Example:
		// axios.post('/api/login', { email, password })
		//   .then(response => console.log(response))
		//   .catch(error => console.log(error));

		console.log("Email:", email, "Password:", password);
	};

	return (
		<div className="h-screen w-screen bg-white flex flex-col md:flex-row md:justify-evenly space-y-10 my-20 md:m-0 items-center px-6 md:px-8">
			{/* Logo on the left */}
			<div className="md:w-1/3 max-w-lg w-1/2 flex justify-start md:ml-16 md:mb-0 mb-10">
				<img src={Logo} alt="Logo" className="w-[300px] h-auto" />
			</div>

			{/* Horizontal divider for small screens */}
			<div className="block md:hidden w-full border-b border-gray-300 px-20"></div>

			{/* Vertical divider for medium and larger screens */}
			<div className="hidden md:block h-2/3 border-l border-gray-300"></div>

			{/* Login form */}
			<div className="md:w-1/3 max-w-sm w-full md:ml-8 md:mb-0 mb-48">
				<h1 className="text-3xl font-medium mb-5 text-primary w-full text-center">
					Login
				</h1>
				<form onSubmit={handleLogin}>
					<input
						className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
						type="email"
						placeholder="Email Address"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					<input
						className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded mt-4"
						type="password"
						placeholder="Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					<div className="mt-4 flex justify-between font-meduim text-sm">
						<label className="flex text-text hover:text-slate-600 cursor-pointer">
							<input className="mr-1" type="checkbox" />
							<span>Remember Me</span>
						</label>
						<a
							className="text-primary hover:text-text hover:underline hover:underline-offset-4"
							href="#"
						>
							Forgot Password?
						</a>
					</div>
					<div className="text-center md:text-left">
						<button
							className="mt-4 bg-primary hover:bg-text px-4 py-2 w-[100px] text-white uppercase rounded text-xs tracking-wider"
							type="submit"
						>
							Login
						</button>
					</div>
				</form>
				<div className="mt-4 font-medium text-sm text-slate-500 text-center md:text-left">
					Don&apos;t have an account?{" "}
					<Link
						to={"/admin/signup"}
						className="text-red-600 hover:underline hover:underline-offset-4"
						href="#"
					>
						Register
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Login;
