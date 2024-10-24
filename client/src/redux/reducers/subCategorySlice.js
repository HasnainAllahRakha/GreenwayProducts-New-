import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

// Async thunk for adding a subcategory
// subCategorySlice.js
export const addSubCategory = createAsyncThunk(
	"subcategories/addSubCategory",
	async (subCategoryData, { rejectWithValue }) => {
		try {
			// Debug log the incoming data
			console.log("Sending subcategory data:", {
				entries: Array.from(subCategoryData.entries()),
			});

			const response = await fetch(
				"http://localhost:5000/api/v1/sub-category/create",
				{
					method: "POST",
					body: subCategoryData,
					// Don't set Content-Type header - browser will set it with boundary for FormData
				}
			);

			// Debug log the response
			console.log("Response status:", response.status);
			const data = await response.json();
			console.log("Response data:", data);

			if (!response.ok) {
				throw new Error(data.message || "Failed to add subcategory");
			}

			return data.data;
		} catch (error) {
			console.error("Error in addSubCategory thunk:", error);
			return rejectWithValue(error.message);
		}
	}
);

// Slice for managing subcategories
const subCategorySlice = createSlice({
	name: "subcategories",
	initialState: {
		subCategories: [],
		loading: false,
		error: null,
	},
	reducers: {
		clearError: (state) => {
			state.error = null;
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(addSubCategory.pending, (state) => {
				state.loading = true;
			})
			.addCase(addSubCategory.fulfilled, (state, action) => {
				state.loading = false;
				state.subCategories.push(action.payload); // Add the new subcategory to the state
				toast.success("Subcategory added successfully!"); // Show success toast
			})
			.addCase(addSubCategory.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload; // Set the error message
				toast.error(action.payload); // Show error toast
			});
	},
});

// Export actions and reducer
export const { clearError } = subCategorySlice.actions;
export default subCategorySlice.reducer;
