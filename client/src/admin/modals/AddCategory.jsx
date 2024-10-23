import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Cookies from "js-cookie"; // Assuming you store token in cookies

const AddCategory = ({ isOpen, onClose }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm();

	// Get the JWT token from cookies
	const token = localStorage.getItem("token"); // Assuming the token is stored with this name

	const onSubmit = async (data) => {
		try {
			const response = await fetch(
				"http://localhost:5000/api/v1/category/create",
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`, // Add Bearer token here
					},
					body: JSON.stringify(data),
				}
			);

			if (!response.ok) {
				throw new Error("Failed to add category");
			}

			const result = await response.json();
			console.log("Category added:", result);

			reset(); // Reset form after successful submission
			onClose(); // Close the modal
		} catch (error) {
			console.error("Error adding category:", error);
		}
	};

	if (!isOpen) return null;

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
			<div className="bg-white rounded-lg shadow-lg w-96 p-6">
				<h2 className="text-xl font-semibold mb-4">Add Category</h2>

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="mb-4">
						<label htmlFor="name" className="block text-sm font-medium">
							Name
						</label>
						<input
							type="text"
							id="name"
							className="w-full p-2 border border-gray-300 rounded mt-1"
							{...register("name", {
								required: "Name is required",
								maxLength: 28,
							})}
						/>
						{errors.name && (
							<span className="text-red-500 text-sm">
								{errors.name.message}
							</span>
						)}
					</div>

					<div className="mb-4">
						<label htmlFor="description" className="block text-sm font-medium">
							Description
						</label>
						<textarea
							id="description"
							className="w-full p-2 border border-gray-300 rounded mt-1"
							{...register("description", {
								required: "Description is required",
								maxLength: 80,
							})}
						/>
						{errors.description && (
							<span className="text-red-500 text-sm">
								{errors.description.message}
							</span>
						)}
					</div>

					<div className="flex justify-end gap-2">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 bg-gray-500 text-white rounded"
						>
							Cancel
						</button>
						<button
							type="submit"
							className="px-4 py-2 bg-blue-500 text-white rounded"
						>
							Add
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddCategory;
