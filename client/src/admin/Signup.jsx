import React from "react";
import { useForm } from "react-hook-form";
import Logo from "../assets/Logo/Logo.svg";
import { Link } from "react-router-dom";

const Signup = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const onSubmit = (data) => {
		// Future API call for signup
		console.log("Signup Data:", data);
	};

	return (
		<div className="h-screen w-screen bg-white flex flex-col md:flex-row md:justify-evenly space-y-4 my-20 md:m-0 items-center px-6 md:px-8">
			{/* Logo on the left */}
			<div className="md:w-1/3 max-w-lg w-1/2 flex justify-start md:ml-16 md:mb-0 mb-10">
				<img src={Logo} alt="Logo" className="w-[300px] h-auto" />
			</div>

			{/* Horizontal divider for small screens */}
			<div className="block md:hidden w-full border-b border-gray-300 px-20"></div>

			{/* Vertical divider for medium and larger screens */}
			<div className="hidden md:block h-2/3 border-l border-gray-300"></div>

			{/* Signup form */}
			<div className="md:w-1/3 max-w-sm w-full md:ml-8 md:mb-0 mb-48">
				<h1 className="text-3xl font-medium mb-5 text-primary w-full text-center">
					Signup
				</h1>
				<form onSubmit={handleSubmit(onSubmit)}>
					{/* Full Name and Email in one row for larger screens */}
					<div className="flex flex-col space-y-4">
						<input
							className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
							type="text"
							placeholder="Full Name"
							{...register("fullName", { required: true })}
						/>
						{errors.fullName && (
							<span className="text-red-500">Full Name is required</span>
						)}

						<input
							className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
							type="email"
							placeholder="Email Address"
							{...register("email", { required: true })}
						/>
						{errors.email && (
							<span className="text-red-500">Email is required</span>
						)}

						{/* Password */}
						<input
							className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded mt-4"
							type="password"
							placeholder="Password"
							{...register("password", { required: true })}
						/>
						{errors.password && (
							<span className="text-red-500">Password is required</span>
						)}

						{/* Phone Number and Address in one row */}
						<div className="flex flex-col md:flex-row md:space-x-4 md:space-y-0 space-y-4">
							<input
								className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
								type="tel"
								placeholder="Phone Number"
								{...register("phoneNo", { required: true })}
							/>
							{errors.phoneNo && (
								<span className="text-red-500">Phone Number is required</span>
							)}

							<input
								className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
								type="text"
								placeholder="Address"
								{...register("address", { required: true })}
							/>
							{errors.address && (
								<span className="text-red-500">Address is required</span>
							)}
						</div>

						{/* Gender and DOB in one row */}
						<div className="flex flex-row md:space-x-4 space-y-0 space-x-2">
							<select
								className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
								{...register("gender", { required: true })}
							>
								<option value="">Select Gender</option>
								<option value="male">Male</option>
								<option value="female">Female</option>
							</select>
							{errors.gender && (
								<span className="text-red-500">Gender is required</span>
							)}
							<input
								className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
								type="date"
								{...register("dob", { required: true })}
							/>
							{errors.dob && (
								<span className="text-red-500">Date of Birth is required</span>
							)}
						</div>
					</div>

					{/* Signup button */}
					<div className="text-center md:text-left">
						<button
							className="mt-4 bg-primary hover:bg-text px-4 py-2 w-[100px] text-white uppercase rounded text-xs tracking-wider"
							type="submit"
						>
							Signup
						</button>
					</div>
					<div className="mt-4 font-regular text-sm text-slate-500 text-center md:text-left">
						Don&apos;t have an account?{" "}
						<Link
							to={"/admin/login"}
							className="text-red-600 hover:underline hover:underline-offset-4"
						>
							Login
						</Link>
					</div>
				</form>
			</div>
		</div>
	);
};

export default Signup;
