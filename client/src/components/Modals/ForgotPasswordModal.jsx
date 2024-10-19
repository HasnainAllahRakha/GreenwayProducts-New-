import React, { useState } from "react";
import { AiOutlineClose } from "react-icons/ai"; // For better close button
import { useForm } from "react-hook-form"; // Importing React Hook Form

const ForgotPasswordModal = ({ isOpen, onClose }) => {
	const [loading, setLoading] = useState(false);
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm(); // Initialize react-hook-form

	const onSubmit = (data) => {
		setLoading(true); // Start loading

		// Simulate API call for sending password reset link
		setTimeout(() => {
			console.log("Forgot Password Email:", data.email);
			setLoading(false); // Stop loading after submission
			// Optionally close the modal after submission
			onClose();
		}, 1500); // Simulate 1.5s loading time
	};

	if (!isOpen) return null;

	return (
		<div
			className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 transition-opacity duration-300"
			aria-modal="true"
			role="dialog"
		>
			<div className="relative bg-white p-8 w-full max-w-lg mx-4 md:mx-0 rounded-lg shadow-lg transition-transform transform md:scale-100 scale-95">
				{/* Close button */}
				<button
					className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
					onClick={onClose}
					aria-label="Close"
				>
					<AiOutlineClose size={24} />
				</button>

				{/* Modal Title */}
				<h2 className="text-xl font-bold mb-6 text-center text-primary">
					Reset Password
				</h2>

				{/* Form */}
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
					{/* Email Input */}
					<input
						type="email"
						placeholder="Enter your email"
						{...register("email", {
							required: "Email is required",
							pattern: {
								value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
								message: "Please enter a valid email address",
							},
						})}
						className={`w-full px-4 py-3 border rounded focus:outline-none focus:ring-2 focus:ring-primary ${
							errors.email ? "border-red-500" : "border-gray-300"
						} focus:border-transparent`}
						required
						aria-label="Email Address"
					/>

					{/* Display Error Message */}
					{errors.email && (
						<p className="text-red-500 text-sm font-medium">
							{errors.email.message}
						</p>
					)}

					{/* Submit Button */}
					<div className="text-right">
						<button
							type="submit"
							className={`${
								loading
									? "bg-gray-400 cursor-not-allowed"
									: "bg-primary hover:bg-text"
							} text-white px-6 py-2 rounded transition-all duration-300`}
							disabled={loading}
						>
							{loading ? "Sending..." : "Submit"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default ForgotPasswordModal;
