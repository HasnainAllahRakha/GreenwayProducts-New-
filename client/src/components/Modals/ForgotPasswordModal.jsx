import React, { useState } from "react";

const ForgotPasswordModal = ({ isOpen, onClose }) => {
	const [email, setEmail] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		// Future API call for sending password reset link
		console.log("Forgot Password Email:", email);
		// Close the modal after submission (optional)
		onClose();
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
			<div className="bg-white p-6 rounded shadow-lg">
				<h2 className="text-lg font-semibold mb-4">Forgot Password</h2>
				<form onSubmit={handleSubmit}>
					<input
						type="email"
						placeholder="Enter your email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full px-4 py-2 border border-gray-300 rounded mb-4"
						required
					/>
					<div className="text-right">
						<button
							type="submit"
							className="bg-primary hover:bg-text text-white px-4 py-2 rounded"
						>
							Submit
						</button>
					</div>
				</form>
				<button onClick={onClose} className="mt-2 text-red-600 hover:underline">
					Close
				</button>
			</div>
		</div>
	);
};

export default ForgotPasswordModal;
