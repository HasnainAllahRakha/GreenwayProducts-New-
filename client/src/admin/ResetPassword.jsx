import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom"; // Import useParams
import Logo from "../assets/Logo/Logo.svg";
import { baseUrl } from "../Urls";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const ResetPassword = () => {
	const { token } = useParams(); // Extract token from URL parameters
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm();
	const [message, setMessage] = useState(null); // To display success/error message
	const [loading, setLoading] = useState(false); // Loading state for button
	const navigate = useNavigate();

	const onReset = async (data) => {
		const { newPassword } = data; // Extract the new password from the form data
		setLoading(true);
		setMessage(null);

		try {
			const response = await fetch(
				`${baseUrl}/api/v1/auth/reset-password/${token}`,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ password: newPassword }), // Sending password as per your request structure
				}
			);

			const result = await response.json();
			console.log(result);
			if (result.status) {
				toast.success(result.message);
				setMessage({ type: "success", text: result.message });
				reset(); // Reset form on success
				navigate("/admin/login");
			} else {
				toast.error(result.message);
				setMessage({ type: "error", text: result.message });
			}
		} catch (error) {
			toast.error(error);
			console.error("Error resetting password:", error);
			console.log(result);
			setMessage({
				type: "error",
				text: error.message || "Network or server error",
			});
		} finally {
			setLoading(false);
		}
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

			{/* Reset Password form */}
			<div className="md:w-1/3 max-w-sm w-full md:ml-8 md:mb-0 mb-48">
				<h1 className="text-3xl font-medium mb-5 text-primary w-full text-center">
					Reset Password
				</h1>
				<form onSubmit={handleSubmit(onReset)}>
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
							pattern: {
								value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/, // Regex for password validation
								message:
									"Password must contain at least one uppercase letter, one lowercase letter, and one number",
							},
						})}
					/>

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
							disabled={loading}
						>
							{loading ? "Sending..." : "Reset"}
						</button>
					</div>

					{/* Message Display */}
					{message && (
						<p
							className={`mt-4 text-xs ${
								message.type === "success" ? "text-green-500" : "text-red-500"
							}`}
						>
							{message.text}
						</p>
					)}
				</form>
			</div>
		</div>
	);
};

export default ResetPassword;
