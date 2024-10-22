import React from "react";
import { useForm } from "react-hook-form";
import Logo from "../assets/Logo/Logo.svg";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../redux/reducers/authSlice";
import BackgroundLogin from "../assets/pics/BackgroundLogin.png";

const Signup = () => {
	const dispatch = useDispatch();
	const { loading, error, user } = useSelector((state) => state.auth);

	const {
		register: formRegister,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const onSubmit = (data) => {
		// Dispatch the register async thunk, passing the full user data
		dispatch(
			register({
				fullName: data.fullName,
				username: data.username,
				email: data.email,
				password: data.password,
				contactNumber: data.contactNumber,
				gender: data.gender,
				address: data.address,
				dateOfBirth: data.dateOfBirth,
			})
		);
	};

	return (
		<div className="flex h-screen">
			{/* Left Side - Gradient Background */}
			<div
				style={{ backgroundImage: `url(${BackgroundLogin})` }}
				className="hidden lg:flex lg:w-1/2  items-center justify-center p-12"
			>
				<div className="text-center">
					<img
						src={Logo}
						alt="Greenway Products"
						className="w-64 h-auto mb-4"
					/>
					<p className="text-primary mt-2">V 1.0</p>
				</div>
			</div>

			{/* Right Side - Signup Form */}
			<div className="w-full lg:w-1/2 bg-[#E6EEF1] flex items-center justify-center p-4 md:p-3 overflow-hidden">
				<div className="max-w-md w-full bg-[#E6EEF1] p-8 ">
					<h2 className="text-2xl font-bold text-center text-text">SIGNUP</h2>
					<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
						<div>
							<label
								htmlFor="username"
								className="block text-text text-sm font-bold mb-2"
							>
								Username
							</label>
							<input
								id="username"
								className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
									errors.username ? "border-red-500" : "border-gray-300"
								} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
								type="text"
								placeholder="Username"
								{...formRegister("username", {
									required: "Username is required", // Error message for required
									validate: {
										isLowercase: (value) => {
											if (value === value.toLowerCase()) {
												return true; // Validation passed
											}
											return "Username must be in lowercase"; // Error message for lowercase validation
										},
									},
								})}
							/>
							{/* Display error message if validation fails */}
							{errors.username && (
								<span className="text-red-500 text-sm">
									{errors.username.message}
								</span>
							)}
						</div>

						<div>
							<label
								htmlFor="fullName"
								className="block text-text text-sm font-bold mb-2"
							>
								Full Name
							</label>
							<input
								id="fullName"
								className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
									errors.fullName ? "border-red-500" : "border-gray-300"
								} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
								type="text"
								placeholder="Full Name"
								{...formRegister("fullName", { required: true })}
							/>
						</div>

						<div>
							<label
								htmlFor="email"
								className="block text-text text-sm font-bold mb-2"
							>
								Email Address
							</label>
							<input
								id="email"
								className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
									errors.email ? "border-red-500" : "border-gray-300"
								} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
								type="email"
								placeholder="Email Address"
								{...formRegister("email", { required: true })}
							/>
						</div>

						<div>
							<label
								htmlFor="password"
								className="block text-text text-sm font-bold mb-2"
							>
								Password
							</label>
							<input
								id="password"
								className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
									errors.password ? "border-red-500" : "border-gray-300"
								} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
								type="password"
								placeholder="Password"
								{...formRegister("password", {
									required: true,
									minLength: {
										value: 8,
										message: "Password must be at least 8 characters long",
									},
									pattern: {
										value:
											/^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/,
										message:
											"Password must contain at least one uppercase letter, one special character, and one digit",
									},
								})}
							/>
						</div>

						<div className="flex flex-col md:flex-row md:space-x-4">
							<div className="w-full md:w-1/2">
								<label
									htmlFor="contactNumber"
									className="block text-text text-sm font-bold mb-2"
								>
									Phone Number
								</label>
								<input
									id="contactNumber"
									className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
										errors.contactNumber ? "border-red-500" : "border-gray-300"
									} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
									type="tel"
									placeholder="Phone Number"
									{...formRegister("contactNumber", { required: true })}
								/>
							</div>
							<div className="w-full md:w-1/2 mt-4 md:mt-0">
								<label
									htmlFor="address"
									className="block text-text text-sm font-bold mb-2"
								>
									Address
								</label>
								<input
									id="address"
									className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
										errors.address ? "border-red-500" : "border-gray-300"
									} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
									type="text"
									placeholder="Address"
									{...formRegister("address", { required: true })}
								/>
							</div>
						</div>

						<div className="flex flex-row space-x-4">
							<div className="w-1/2">
								<label
									htmlFor="gender"
									className="block text-text text-sm font-bold mb-2"
								>
									Gender
								</label>
								<select
									id="gender"
									className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
										errors.gender ? "border-red-500" : "border-gray-300"
									} rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
									{...formRegister("gender", { required: true })}
								>
									<option value="" disabled selected>
										Select Gender
									</option>
									<option value="male">Male</option>
									<option value="female">Female</option>
								</select>
							</div>
							<div className="w-1/2">
								<label
									htmlFor="dateOfBirth"
									className="block text-text text-sm font-bold mb-2"
								>
									Date of Birth
								</label>
								<input
									id="dateOfBirth"
									className="text-sm w-full px-3 py-2 border border-solid font-regular border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
									type="date"
									{...formRegister("dateOfBirth", { required: true })}
								/>
							</div>
						</div>

						<button
							className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
							type="submit"
							disabled={loading}
						>
							{loading ? "Signing up..." : "Signup"}
						</button>

						{/* Error and success messages */}
						<div className="text-center">
							{(errors.fullName?.type === "required" ||
								errors.email?.type === "required" ||
								errors.password?.type === "required" ||
								errors.contactNumber?.type === "required" ||
								errors.address?.type === "required" ||
								errors.username?.type === "required" ||
								errors.gender?.type === "required") && (
								<span className="text-sm font-medium text-red-500">
									All fields are required
								</span>
							)}

							{errors.password?.type === "pattern" && (
								<span className="text-sm font-medium text-red-500">
									{errors.password.message}
								</span>
							)}

							{error && (
								<span className="text-sm font-medium text-red-500">
									{error}
								</span>
							)}

							{user && (
								<span className="text-sm font-medium text-green-500">
									Registered successfully! Welcome, {user.email}
								</span>
							)}
						</div>

						<p className="mt-4 text-center text-sm text-gray-600">
							Already have an account?{" "}
							<Link to="/admin/login" className="text-primary hover:underline">
								Login
							</Link>
						</p>
					</form>
				</div>
			</div>
		</div>
	);
};

export default Signup;
