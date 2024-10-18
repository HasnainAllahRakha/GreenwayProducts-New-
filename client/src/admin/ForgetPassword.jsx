import React from "react";
import { useForm } from "react-hook-form";
import Logo from "../assets/Logo/Logo.svg";

const ForgetPassword = () => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const onForget = (data) => {
		// API call or further logic can go here
		console.log("Password reset data:", data);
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

			{/* Forget Password form */}
			<div className="md:w-1/3 max-w-sm w-full md:ml-8 md:mb-0 mb-48">
				<h1 className="text-3xl font-medium mb-5 text-primary w-full text-center">
					Reset Password
				</h1>
				<form onSubmit={handleSubmit(onForget)}>
					{/* New Password */}
					<input
						className={`text-sm w-full px-4 py-2 border border-solid ${
							errors.newPassword ? "border-red-500" : "border-gray-300"
						} rounded`}
						type="password"
						placeholder="New Password"
						{...register("newPassword", {
							required: "New password is required",
							minLength: {
								value: 8,
								message: "Password must be at least 8 characters long",
							},
						})}
					/>
					{errors.newPassword && (
						<p className="text-red-500 text-xs mt-1">
							{errors.newPassword.message}
						</p>
					)}

					{/* Confirm Password */}
					<input
						className={`text-sm w-full px-4 py-2 border border-solid ${
							errors.confirmPassword ? "border-red-500" : "border-gray-300"
						} rounded mt-4`}
						type="password"
						placeholder="Confirm Password"
						{...register("confirmPassword", {
							required: "Please confirm your password",
							validate: (value, { newPassword }) =>
								value === newPassword || "Passwords do not match",
						})}
					/>
					{errors.confirmPassword && (
						<p className="text-red-500 text-xs mt-1">
							{errors.confirmPassword.message}
						</p>
					)}

					{/* Submit Button */}
					<div className="text-center md:text-left">
						<button
							className="mt-4 bg-primary hover:bg-text px-4 py-2 w-[100px] text-white uppercase rounded text-xs tracking-wider"
							type="submit"
						>
							Reset
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default ForgetPassword;
