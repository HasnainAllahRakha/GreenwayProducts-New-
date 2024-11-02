import React from "react";
import { useForm, Controller } from "react-hook-form";
import { Shield, X, Save, Lock } from "lucide-react";
import { toast } from "react-toastify";

const AddPrivilegeModal = ({
	isOpen,
	onClose,
	fetchPrivileges,
	onAddPrivilage,
}) => {
	const { control, handleSubmit, reset } = useForm({
		defaultValues: {
			role: "",
			permissions: {
				Category: {
					create: false,
					update: false,
				},
				SubCategory: {
					create: false,
					update: false,
				},
				Products: {
					create: false,
					update: false,
					statusChange: false,
				},
				Blog: {
					create: false,
					update: false,
					statusChange: false,
				},
				Quotations: {
					update: false,
					statusChange: false,
				},
			},
		},
	});

	const onSubmit = async (data) => {
		// Helper function to convert a string to camelCase
		const toCamelCase = (str) => {
			return str
				.replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) =>
					index === 0 ? match.toLowerCase() : match.toUpperCase()
				)
				.replace(/\s+/g, "");
		};

		// Format the data to match the API's expected structure
		const formattedData = {
			role: data.role,
			permissions: Object.entries(data.permissions).reduce(
				(acc, [key, value]) => {
					acc[toCamelCase(key)] = value; // Convert keys to camelCase
					return acc;
				},
				{}
			),
		};

		// Debugging: Log the formatted data
		console.log("Formatted Data to Submit:", formattedData); // <-- Add this line

		// Send the POST request to the API
		try {
			const response = await fetch(
				"https://greenway-backend.onrender.com/api/v1/permission/create",
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${localStorage.getItem('token')}`, // Include the token in the Authorization header
					},
					body: JSON.stringify(formattedData),
				}
			);

			const result = await response.json();

			if (response.ok) {
				toast.success(result.message);
				reset();
				onClose(); // Close modal on success
				fetchPrivileges();
				onAddPrivilage();
			} else {
				toast.error(result.message);
				console.error(result.message); // Handle error if the request fails
			}
		} catch (error) {
			console.error("Error creating permission:", error);
		}
	};

	if (!isOpen) return null;

	// Helper function to determine if a permission has status change
	const hasStatusChange = (permissionName) => {
		return ["Product", "Blog", "Quotations"].includes(permissionName);
	};

	const permissionNames = [
		"Category",
		"SubCategory",
		"Product",
		"Blog",
		"Quotations",
	];

	return (
		<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
			<div className="bg-gray-900 rounded-lg w-full max-w-3xl shadow-xl">
				{/* Header */}
				<div className="flex items-center justify-between p-4 border-b border-gray-700">
					<div className="flex items-center space-x-2">
						<Shield className="w-6 h-6 text-blue-500" />
						<h2 className="text-xl font-semibold text-white">Add Privilege</h2>
					</div>
					<button
						onClick={onClose}
						className="text-gray-400 hover:text-white transition-colors"
					>
						<X className="w-6 h-6" />
					</button>
				</div>

				{/* Form */}
				<form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-6">
					{/* Role Input */}
					<div className="space-y-2">
						<div className="flex items-center space-x-2">
							<Lock className="w-4 h-4 text-gray-400" />
							<label htmlFor="role" className="text-sm font-medium text-white">
								Role Name
							</label>
						</div>
						<Controller
							name="role"
							control={control}
							rules={{ required: true }}
							render={({ field }) => (
								<input
									{...field}
									type="text"
									className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
									placeholder="Enter role name"
								/>
							)}
						/>
					</div>

					{/* Permissions Table */}
					<div className="overflow-x-auto">
						<table className="w-full text-white border-collapse text-w">
							<thead>
								<tr className="bg-gray-800">
									<th className="p-3 text-left font-medium text-gray-300 border border-gray-700">
										Permission
									</th>
									<th className="p-3 text-center font-medium text-gray-300 border border-gray-700">
										Create
									</th>
									<th className="p-3 text-center font-medium text-gray-300 border border-gray-700">
										Update
									</th>
									<th className="p-3 text-center font-medium text-gray-300 border border-gray-700">
										Status Change
									</th>
								</tr>
							</thead>
							<tbody>
								{permissionNames.map((perm) => (
									<tr key={perm} className="hover:bg-gray-800">
										<td className="p-3 border border-gray-700">{perm}</td>
										<td className="p-3 border border-gray-700 text-center">
											{/* Hide 'create' checkbox for Quotations */}
											{perm !== "Quotations" ? (
												<Controller
													name={`permissions.${perm}.create`}
													control={control}
													render={({ field }) => (
														<input
															type="checkbox"
															checked={field.value}
															onChange={(e) => field.onChange(e.target.checked)}
															className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-900"
														/>
													)}
												/>
											) : (
												<span className="text-gray-500">—</span>
											)}
										</td>
										<td className="p-3 border border-gray-700 text-center">
											<Controller
												name={`permissions.${perm}.update`}
												control={control}
												render={({ field }) => (
													<input
														type="checkbox"
														checked={field.value}
														onChange={(e) => field.onChange(e.target.checked)}
														className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-900"
													/>
												)}
											/>
										</td>
										<td className="p-3 border border-gray-700 text-center">
											{hasStatusChange(perm) ? (
												<Controller
													name={`permissions.${perm}.statusChange`}
													control={control}
													render={({ field }) => (
														<input
															type="checkbox"
															checked={field.value}
															onChange={(e) => field.onChange(e.target.checked)}
															className="w-4 h-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500 focus:ring-offset-gray-900"
														/>
													)}
												/>
											) : (
												<span className="text-gray-500">—</span>
											)}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Footer */}
					<div className="flex justify-end space-x-3">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 flex items-center space-x-2"
						>
							<X className="w-4 h-4" />
							<span>Cancel</span>
						</button>
						<button
							type="submit"
							className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center space-x-2"
						>
							<Save className="w-4 h-4" />
							<span>Save Privileges</span>
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AddPrivilegeModal;
