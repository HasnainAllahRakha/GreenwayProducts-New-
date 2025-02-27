import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import config from "../../Config/config";
// Fetch all subcategories
const GWT_Token = localStorage.getItem("GWT_Token");
export const fetchSubCategories = createAsyncThunk(
	"subCategory/fetchSubCategories",
	async (_, { rejectWithValue }) => {
		try {
			const response = await fetch(`${config.baseUrl}/api/v1/sub-category/`);
			const data = await response.json();
			// console.log("Fetched Subcategories:", data.data);

			if (!response.ok) {
				return rejectWithValue(data.message || "Failed to fetch subcategories");
			}

			return data.data || [];
		} catch (error) {
			console.error("Error fetching subcategories:", error);
			return rejectWithValue(error.message || "Failed to fetch subcategories");
		}
	}
);

// Fetch subcategories by category ID
export const fetchSubCategoriesByCategoryId = createAsyncThunk(
	"subCategory/fetchSubCategoriesByCategoryId",
	async (categoryId, { rejectWithValue }) => {
		try {
			if (!categoryId) {
				throw new Error("Category ID is required.");
			}

			const response = await fetch(
				`${config.baseUrl}/api/v1/sub-category/by-category-id/${categoryId}`
			);

			const data = await response.json();
			// console.log("Fetched Subcategories by Category ID:", data.data);

			if (!response.ok) {
				return rejectWithValue(
					data.message || "Failed to fetch subcategories by category ID"
				);
			}

			return data.data || [];
		} catch (error) {
			console.error("Error fetching subcategories by category ID:", error);
			return rejectWithValue(
				error.message || "Failed to fetch subcategories by category ID"
			);
		}
	}
);

// Fetch subcategory by ID
export const fetchSubCategoryById = createAsyncThunk(
	"subCategory/fetchSubCategoryById",
	async (subCategoryId, { rejectWithValue }) => {
		try {
			if (!subCategoryId) {
				throw new Error("Subcategory ID is required.");
			}

			const response = await fetch(
				`${config.baseUrl}/api/v1/sub-category/${subCategoryId}`
			);

			const data = await response.json();
			// console.log("Fetched Subcategory by ID:", data.data);

			if (!response.ok) {
				return rejectWithValue(
					data.message || "Failed to fetch subcategory by ID"
				);
			}

			return data.data;
		} catch (error) {
			console.error("Error fetching subcategory by ID:", error);
			return rejectWithValue(
				error.message || "Failed to fetch subcategory by ID"
			);
		}
	}
);

// Add a new subcategory
export const addSubCategory = createAsyncThunk(
	"subCategory/addSubCategory",
	async (subCategoryData, { rejectWithValue }) => {
		try {
			const response = await fetch(
				`${config.baseUrl}/api/v1/sub-category/create`,
				{
					method: "POST",
					headers: {
						Authorization: `Bearer ${GWT_Token}`, // Pass Bearer GWT_Token
					},
					body: subCategoryData, // FormData for file upload
				}
			);

			const data = await response.json();
			// console.log("Added Subcategory Response:", data);

			if (!response.ok) {
				// console.log(data.message);
				throw new Error(data.message || "Failed to add subcategory");
			}

			return data.data;
		} catch (error) {
			console.error("Error in addSubCategory thunk:", error);
			return rejectWithValue(error.message);
		}
	}
);

// Initial state
const initialState = {
	subCategories: [],
	subCategory: null, // For single subcategory
	loading: false,
	error: null,
};

const subCategorySlice = createSlice({
	name: "subCategory",
	initialState,
	reducers: {
		clearError: (state) => {
			state.error = null;
		},
		clearSubCategories: (state) => {
			state.subCategories = [];
			state.subCategory = null; // Clear single subcategory as well
		},
	},
	extraReducers: (builder) => {
		builder
			// Fetch all subcategories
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

			// Fetch subcategories by category ID
			.addCase(fetchSubCategoriesByCategoryId.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchSubCategoriesByCategoryId.fulfilled, (state, action) => {
				state.loading = false;
				state.subCategories = action.payload;
				state.error = null;
			})
			.addCase(fetchSubCategoriesByCategoryId.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				state.subCategories = [];
			})

			// Fetch subcategory by ID
			.addCase(fetchSubCategoryById.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchSubCategoryById.fulfilled, (state, action) => {
				state.loading = false;
				state.subCategory = action.payload;
				state.error = null;
			})
			.addCase(fetchSubCategoryById.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
				state.subCategory = null;
			})

			// Add new subcategory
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
