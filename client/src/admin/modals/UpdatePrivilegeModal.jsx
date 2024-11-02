import React, { useEffect, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { Shield, X, Save, Lock } from "lucide-react";
import { toast } from "react-toastify";

const UpdatePrivilegeModal = ({
	isOpen,
	onClose,
	privilegeData,
	fetchPrivileges,
	onUpdate,
}) => {
	const initialDataRef = useRef(null);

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
				Product: {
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

	// Set form values when privilegeData changes
	useEffect(() => {
		console.log("Orignal", privilegeData);
		if (privilegeData) {
			const formattedData = {
				role: privilegeData.role,
				permissions: {
					Category: {
						create: privilegeData.permissions.category?.create || false,
						update: privilegeData.permissions.category?.update || false,
					},
					SubCategory: {
						create: privilegeData.permissions.subCategory?.create || false,
						update: privilegeData.permissions.subCategory?.update || false,
					},
					Product: {
						create: privilegeData.permissions.product?.create || false,
						update: privilegeData.permissions.product?.update || false,
						statusChange:
							privilegeData.permissions.product?.statusChange || false,
					},
					Blog: {
						create: privilegeData.permissions.blog?.create || false,
						update: privilegeData.permissions.blog?.update || false,
						statusChange: privilegeData.permissions.blog?.statusChange || false,
					},
					Quotations: {
						update: privilegeData.permissions.quotations?.update || false,
						statusChange:
							privilegeData.permissions.quotations?.statusChange || false,
					},
				},
			};
			reset(formattedData);
			initialDataRef.current = formattedData;
		}
	}, [privilegeData, reset]);
	// Simple deep comparison function
	const areObjectsEqual = (obj1, obj2) => {
		const stringifyObject = (obj) =>
			JSON.stringify(obj, Object.keys(obj).sort());
		return stringifyObject(obj1) === stringifyObject(obj2);
	};

	const onSubmit = async (data) => {
		// Helper function to convert a string to camelCase
		if (areObjectsEqual(initialDataRef.current, data)) {
			toast.info("No changes detected in the form");
			return;
		}

		if (JSON.stringify(data) === JSON.stringify(privilegeData)) {
			console.log(true);
			toast.success("No Changes detected");
		}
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
					acc[toCamelCase(key)] = value;
					return acc;
				},
				{}
			),
		};

		console.log("Formatted", formattedData);

		try {
			const token = localStorage.getItem("token");
			const response = await fetch(
				`https://greenway-backend.onrender.com/api/v1/permission/${privilegeData._id}`,
				{
					method: "PATCH",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`,
					},
					body: JSON.stringify(formattedData),
				}
			);

			const result = await response.json();

			if (result.success) {
				toast.success(result.message);
				onClose();
				fetchPrivileges();
				onUpdate();
			} else {
				toast.error(result.message || "Failed to update privileges");
			}
		} catch (error) {
			console.error("Error updating permission:", error);
			toast.error("Failed to update privileges");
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
						<h2 className="text-xl font-semibold text-white">
							Update Privilege
						</h2>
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
						<table className="w-full text-white border-collapse">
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
							<span>Update Privileges</span>
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default UpdatePrivilegeModal;
