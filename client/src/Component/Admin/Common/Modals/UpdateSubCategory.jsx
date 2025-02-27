import React from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Trash2Icon,Plus } from "lucide-react";
import config from "../../../../Config/config";

const UpdateSubCategoryModal = ({
	isOpen,
	subCategory,
	onClose,
	onSuccess,
	handleDropdownClick,
}) => {
	if (!isOpen || !subCategory) return null;

	const [image, setImage] = React.useState(subCategory.image || null);
	const initialImage = React.useRef(subCategory.image);
	const [submitErrors, setSubmitErrors] = React.useState({});

	const {
		register,
		handleSubmit,
		formState: { isDirty },
		watch,
	} = useForm({
		defaultValues: {
			name: subCategory.name,
			description: subCategory.description,
		},
	});

	const GWP_Token = localStorage.getItem("GWP_Token");

	// Watch form fields for changes
	const watchedName = watch("name");
	const watchedDescription = watch("description");

	const containsSpecialChars = (text) => {
		const specialCharsRegex = /[<>=`%$;'[\]{}<>]/;
		return specialCharsRegex.test(text);
	};

	const validateForm = (data) => {
		const errors = {};

		// Name validation
		if (!data.name || data.name.trim() === "") {
			errors.name = "Name cannot be empty";
		} else if (data.name.length > 50) {
			errors.name = "Name cannot exceed 50 characters";
		} else if (containsSpecialChars(data.name)) {
			errors.name = "Name contains invalid characters";
		}

		// Description validation
		if (!data.description || data.description.trim() === "") {
			errors.description = "Description cannot be empty";
		} else if (data.description.length < 1) {
			errors.description = `Description must be at least 1 characters (currently ${data.description.length})`;
		} else if (containsSpecialChars(data.description)) {
			errors.description = "Description contains invalid characters";
		}

		return errors;
	};

	const removeImage = () => setImage(null);

	const handleImageChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImage({ file, url: reader.result });
			};
			reader.readAsDataURL(file);
		}
	};

	// Check if any changes are made to the form
	const hasFormChanges = React.useMemo(() => {
		const nameChanged = watchedName !== subCategory.name;
		const descriptionChanged = watchedDescription !== subCategory.description;
		const imageChanged =
			image?.file !== undefined ||
			(initialImage.current !== null && image === null) ||
			(initialImage.current === null && image !== null);

		return nameChanged || descriptionChanged || imageChanged;
	}, [
		watchedName,
		watchedDescription,
		image,
		subCategory.name,
		subCategory.description,
	]);

	const onSubmit = async (data) => {
		if (!hasFormChanges) {
			toast.info("No changes detected.");
			return;
		}

		// Validate form
		const validationErrors = validateForm(data);
		if (Object.keys(validationErrors).length > 0) {
			setSubmitErrors(validationErrors);
			return;
		}

		try {
			const formData = new FormData();
			formData.append("name", data.name);
			formData.append("description", data.description);

			if (image?.file) formData.append("image", image.file);

			const response = await fetch(
				`${config.baseUrl}/api/v1/sub-category/${subCategory._id}`,
				{
					headers: {
						Authorization: `Bearer ${GWP_Token}`,
					},
					method: "PATCH",
					body: formData,
				}
			);

			if (!response.ok) throw new Error("Failed to update subcategory");

			toast.success("Subcategory updated successfully!");
			setSubmitErrors({});
			onSuccess();

			handleDropdownClick(subCategory.category, null, true); // Prevent toggle
		} catch (error) {
			console.error("Error updating subcategory:", error);
			toast.error("Error updating subcategory.");
		}
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
			<div className="bg-gray-800 text-white p-4 rounded shadow-md max-w-xs w-full flex flex-col">
				<div className="mb-4">
					<h3 className="text-lg font-bold">Update Subcategory</h3>
				</div>

				<div className="mb-4">
					<h3 className="text-lg font-bold mb-2">Subcategory Image</h3>
					<div className="mb-4">
						{image ? (
							<div className="relative mb-4">
								<img
									src={image.url || subCategory.image}
									alt="Subcategory"
									className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
								/>
								<button
									onClick={removeImage}
									className="absolute top-2 right-2 bg-gray-800 text-gray-400 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors shadow-md"
								>
									<Trash2Icon className="w-4 h-4 text-white" />
								</button>
							</div>
						) : (
							<label className="cursor-pointer block">
								<div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center hover:border-blue-500">
									<div className="flex  justify-center items-center">
									<span className="text-sm text-blue-400 flex-col justify-center items-center">
                    <Plus />{" "}
                  </span>
                  <div className="flex flex-col ">
                    <span className="text-sm text-blue-400">
                      {`Format: JPG, JPEG , PNG`}
                    </span>
                    <span className="text-sm text-blue-400">
                      {` Size: 3 MB `}
                    </span>
                    <span className="text-sm text-blue-400">
                      {`Dimension: 1000 x 1500 px.`}
                    </span>
                  </div>
									</div>
									<input
										type="file"
										accept="image/*"
										onChange={handleImageChange}
										className="hidden"
									/>
								</div>
							</label>
						)}
					</div>
				</div>

				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="mb-4">
						<label htmlFor="name" className="block mb-2">
							Name:
						</label>
						<input
							type="text"
							id="name"
							className={`w-full p-2 bg-gray-700 rounded border ${
								submitErrors.name ? "border-red-500" : "border-gray-600"
							}`}
							{...register("name")}
						/>
						{submitErrors.name && (
							<span className="text-red-500 text-sm">{submitErrors.name}</span>
						)}
					</div>

					<div className="mb-4">
						<label htmlFor="description" className="block mb-2">
							Description:
						</label>
						<textarea
							id="description"
							className={`w-full p-2 bg-gray-700 rounded border ${
								submitErrors.description ? "border-red-500" : "border-gray-600"
							}`}
							rows={3}
							{...register("description")}
						/>
						{submitErrors.description && (
							<span className="text-red-500 text-sm">
								{submitErrors.description}
							</span>
						)}
						<p className="mt-1 text-sm text-gray-400">
							{watchedDescription?.length || 0}/500 characters
						</p>
					</div>

					<div className="flex justify-end gap-2">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
						>
							Cancel
						</button>
						<button
							type="submit"
							className={`px-4 py-2 ${
								hasFormChanges
									? "bg-blue-500 hover:bg-blue-600 text-white"
									: "bg-gray-500 text-gray-300 cursor-not-allowed"
							} rounded`}
							disabled={!hasFormChanges}
						>
							Update
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default UpdateSubCategoryModal;
