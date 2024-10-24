// subCategorySlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

export const fetchSubCategories = createAsyncThunk(
	"subCategory/fetchSubCategories",
	async (categoryId, { rejectWithValue }) => {
		try {
			// Log the categoryId to debug
			console.log("Fetching subcategories for category ID:", categoryId);

			// Validate that categoryId is present and a number
			if (!categoryId || isNaN(categoryId)) {
				throw new Error("Invalid category ID");
			}

			const response = await fetch(
				`http://localhost:5000/api/v1/sub-category/by-category/${categoryId}`
			);

			// Log the response status
			console.log("Response status:", response.status);

			const data = await response.json();
			console.log("Response data:", data);

			if (!response.ok) {
				return rejectWithValue(data.message || "Failed to fetch subcategories");
			}

			return data.data || []; // Ensure we always return an array
		} catch (error) {
			console.error("Error fetching subcategories:", error);
			return rejectWithValue(error.message || "Failed to fetch subcategories");
		}
	}
);

export const addSubCategory = createAsyncThunk(
	"subCategory/addSubCategory",
	async (subCategoryData, { rejectWithValue }) => {
		try {
			console.log("Sending subcategory data:", {
				entries: Array.from(subCategoryData.entries()),
			});

			const response = await fetch(
				"http://localhost:5000/api/v1/sub-category/create",
				{
					method: "POST",
					body: subCategoryData,
				}
			);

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

const subCategorySlice = createSlice({
	name: "subCategory", // Changed to match the state selector
	initialState: {
		subCategories: [], // Make sure this matches the property name used in selectors
		loading: false,
		error: null,
	},
	reducers: {
		clearError: (state) => {
			state.error = null;
		},
		clearSubCategories: (state) => {
			state.subCategories = [];
		},
	},
	extraReducers: (builder) => {
		builder
			// Fetch SubCategories
			.addCase(fetchSubCategories.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchSubCategories.fulfilled, (state, action) => {
				state.loading = false;
				state.subCategories = action.payload;
				state.error = null;
			})
			.addCase(fetchSubCategories.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				state.subCategories = [];
			})
			// Add SubCategory
			.addCase(addSubCategory.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addSubCategory.fulfilled, (state, action) => {
				state.loading = false;
				state.subCategories.push(action.payload);
				state.error = null;
				toast.success("Subcategory added successfully!");
			})
			.addCase(addSubCategory.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				toast.error(action.payload);
			});
	},
});

export const { clearError, clearSubCategories } = subCategorySlice.actions;
export default subCategorySlice.reducer;
