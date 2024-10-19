import React from "react";
import { useForm } from "react-hook-form";
import Logo from "../assets/Logo/Logo.svg";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { register } from "../redux/reducers/authSlice"; // Import the register action from authSlice

const Signup = () => {
	const dispatch = useDispatch();
	const { loading, error, user } = useSelector((state) => state.auth);

	const {
		register: formRegister,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const onSubmit = (data) => {
		// Dispatch the register action with form data
		dispatch(register({ email: data.email, password: data.password }));
		console.log("Signup Data:", data);
	};

	return (
		<div className="h-screen w-screen bg-white flex flex-col md:flex-row md:justify-evenly md:space-y-4 space-y-2 my-5 md:m-0 items-center px-6 md:px-8">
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
							className={`text-sm w-full px-4 py-2 border border-solid ${
								errors.fullName ? "border-red-500" : "border-gray-300"
							} rounded`}
							type="text"
							placeholder="Full Name"
							{...formRegister("fullName", { required: true })}
						/>

						<input
							className={`text-sm w-full px-4 py-2 border border-solid ${
								errors.email ? "border-red-500" : "border-gray-300"
							} rounded`}
							type="email"
							placeholder="Email Address"
							{...formRegister("email", { required: true })}
						/>

						{/* Password */}
						<input
							className={`text-sm w-full px-4 py-2 border border-solid ${
								errors.password ? "border-red-500" : "border-gray-300"
							} rounded`}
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

						{/* Phone Number and Address in one row */}
						<div className="flex flex-col md:flex-row md:space-x-4 md:space-y-0 space-y-4">
							<input
								className={`text-sm w-full px-4 py-2 border border-solid ${
									errors.phoneNo ? "border-red-500" : "border-gray-300"
								} rounded`}
								type="tel"
								placeholder="Phone Number"
								{...formRegister("phoneNo", { required: true })}
							/>

							<input
								className={`text-sm w-full px-4 py-2 border border-solid ${
									errors.address ? "border-red-500" : "border-gray-300"
								} rounded`}
								type="text"
								placeholder="Address"
								{...formRegister("address", { required: true })}
							/>
						</div>

						{/* Gender and DOB in one row */}
						<div className="flex flex-row md:space-x-4 space-y-0 space-x-2">
							<select
								className={` select select-bordered max-w-xs text-sm w-full px-2 py-2 border border-solid ${
									errors.gender ? "border-red-500" : "border-gray-300"
								} rounded`}
								{...formRegister("gender", { required: true })}
							>
								<option disabled selected>
									Gender
								</option>
								<option value="male">Male</option>
								<option value="female">Female</option>
							</select>

							<input
								className="text-sm w-full px-4 py-2 border border-solid border-gray-300 rounded"
								type="date"
								{...formRegister("dob", { required: true })}
							/>
						</div>
					</div>

					{/* Signup button */}
					<div className="text-center md:text-left">
						<button
							className="mt-4 bg-primary hover:bg-text px-4 py-2 w-[100px] text-white uppercase rounded text-xs tracking-wider"
							type="submit"
							disabled={loading}
						>
							Signup
						</button>
					</div>

					{/* Error and success messages */}
					<div className="flex w-auto h-auto flex-col text-md font-medium items-center md:items-start justify-start py-2">
						{/* All fields are required */}
						{(errors.fullName?.type === "required" ||
							errors.email?.type === "required" ||
							errors.password?.type === "required" ||
							errors.phoneNo?.type === "required" ||
							errors.address?.type === "required" ||
							errors.gender?.type === "required") && (
							<span className="text-sm font-medium text-red-500">
								All fields are required
							</span>
						)}

						{/* Password pattern error */}
						{errors.password?.type === "pattern" && (
							<span className="text-sm font-medium text-red-500">
								{errors.password.message}
							</span>
						)}

						{/* Registration error */}
						{error && (
							<span className="text-sm font-medium text-red-500">{error}</span>
						)}

						{/* Success message */}
						{user && (
							<span className="text-sm font-medium text-green-500">
								Registered successfully! Welcome, {user.email}
							</span>
						)}
					</div>

					<div className="mt-4 font-regular text-sm text-slate-500 text-center md:text-left">
						Already have an account?{" "}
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
