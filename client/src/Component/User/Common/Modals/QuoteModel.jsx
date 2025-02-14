import React, { useRef, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import config from "../../../../Config/config";

const QuoteModal = ({ setIsModalOpen, product }) => {
	const [successMessage, setSuccessMessage] = useState("");
	const modalRef = useRef(null);

	// Initialize the form with default values to optimize for autofill
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm({
		defaultValues: {
			fullName: "", // Autofillable fields
			phoneNumber: "",
			email: "",
			address: "",
			message: "",
			product: product._id, // You can set the default value for product
		},
	});

	const onSubmit = async (data) => {
		try {
			const response = await fetch(`${config.baseUrl}/api/v1/quotation/create`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(data),
			});

			if (!response.ok) {
				throw new Error("Failed to submit quote");
			}

			const result = await response.json();
			console.log(result); // Handle the result as needed

			reset();
			setSuccessMessage("Quote submitted successfully!");
			setTimeout(() => {
				setSuccessMessage("");
				setIsModalOpen(false); // Optionally close the modal after submission
			}, 2000);
		} catch (error) {
			console.error(error);
			// Handle error (e.g., show an error message)
		}
	};

	// Function to handle closing the modal when clicking outside of it
	const handleClickOutside = (event) => {
		if (modalRef.current && !modalRef.current.contains(event.target)) {
			setIsModalOpen(false); // Close the modal
		}
	};

	useEffect(() => {
		// Attach event listener for clicking outside
		document.addEventListener("mousedown", handleClickOutside);

		// Cleanup event listener on unmount
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, []);

	return (
		<div>
			{/* Dark background overlay */}
			<div className="fixed inset-0 bg-black bg-opacity-50 z-40"></div>

			{/* Modal content */}
			<div
				className="fixed inset-0 z-50 flex items-center justify-center"
				style={{ boxShadow: "0px 4px 15px rgba(0, 0, 0, 1)" }}
			>
				<div
					ref={modalRef}
					className="bg-white p-6 rounded-lg w-full max-w-lg shadow-lg"
				>
					{/* Form inside modal */}
					<div className="w-full mb-2">
						<div className="bg-white rounded-lg">
							<h1 className="text-[32px] font-bold mb-10">GET FREE QUOTE</h1>
							<form onSubmit={handleSubmit(onSubmit)}>
								<div className="mb-4">
									<select
										{...register("product", {
											required: "Please select a product",
										})}
										className="w-full p-2 border border-1 border-black rounded bg-white"
									>
										{/* Pre-select the current product */}
										<option value={product._id}>
											{product.name || "Loading..."}
										</option>
									</select>
									{errors.product && (
										<p className="text-red-500 text-xs mt-1">
											{errors.product.message}
										</p>
									)}
								</div>

								<div className="flex mb-4 space-x-4">
									{/* Full Name Field */}
									<input
										type="text"
										placeholder="Full Name"
										className="w-1/2 p-2 border rounded border-1 border-black placeholder-black"
										{...register("fullName", {
											required: "Please enter your full name",
											minLength: {
												value: 3,
												message: "Full Name should be at least 3 characters",
											},
										})}
									/>
									{errors.fullName && (
										<p className="text-red-500 text-xs mt-1">
											{errors.fullName.message}
										</p>
									)}

									{/* phoneNumber Number Field */}
									<input
										type="tel"
										placeholder="Phone No"
										className="w-1/2 p-2 border border-1 border-black rounded placeholder-black"
										{...register("phoneNumber", {
											required: "Please enter your phoneNumber number",
											pattern: {
												value: /^[0-9]{11}$/,
												message: "Phone number must be 11 digits",
											},
										})}
									/>
									{errors.phoneNumber && (
										<p className="text-red-500 text-xs mt-1">
											{errors.phoneNumber.message}
										</p>
									)}
								</div>

								<div className="mb-4">
									{/* Email Field */}
									<input
										type="email"
										placeholder="Email"
										className="w-full p-2 border border-1 border-black rounded placeholder-black"
										{...register("email", {
											required: "Please enter your email",
											pattern: {
												value: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
												message: "Please enter a valid email address",
											},
										})}
									/>
									{errors.email && (
										<p className="text-red-500 text-xs mt-1">
											{errors.email.message}
										</p>
									)}
								</div>

								<div className="mb-4">
									{/* Address Field */}
									<input
										type="text"
										placeholder="Address"
										className="w-full p-2 border border-1 border-black rounded placeholder-black"
										{...register("address", {
											required: "Please enter your address",
										})}
									/>
									{errors.address && (
										<p className="text-red-500 text-xs mt-1">
											{errors.address.message}
										</p>
									)}
								</div>

								<div className="mb-4">
									{/* Message Field */}
									<textarea
										placeholder="Message.."
										rows={4}
										className="w-full p-2 border border-1 border-black rounded placeholder-black"
										{...register("message", {
											required: "Please enter your message",
										})}
									></textarea>
									{errors.message && (
										<p className="text-red-500 text-xs mt-1">
											{errors.message.message}
										</p>
									)}
								</div>

								<div className="flex flex-col justify-center items-center">
									<button
										type="submit"
										className="bg-primary text-white py-2 px-6 rounded lg:w-2/4 button-gradient buttontext hover:reverse-button-gradient transition-all duration-300"
									>
										SUBMIT
									</button>
									<p className="text-sm font-bold py-3 text-green-500">
										{successMessage}
									</p>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default QuoteModal;
