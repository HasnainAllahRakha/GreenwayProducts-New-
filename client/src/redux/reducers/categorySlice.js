import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Async thunk for fetching categories
export const fetchCategories = createAsyncThunk(
	"category/fetchCategories",
	async (_, { rejectWithValue }) => {
		try {
			const response = await fetch("http://localhost:5000/api/v1/category"); // API endpoint to fetch categories

			const data = await response.json();
			console.log("Fetched Categories:", data.data); // Log the fetched data

			if (!response.ok) {
				return rejectWithValue(data.message || "Failed to fetch categories");
			}

			return data.data; // Assuming the categories are in the `data.data` field
		} catch (error) {
			console.error("Error fetching categories:", error); // Log any errors
			return rejectWithValue("Network error: " + error.message);
		}
	}
);

// Async thunk for adding a new category
export const addCategory = createAsyncThunk(
	"category/addCategory",
	async (categoryData, { rejectWithValue }) => {
		const token = localStorage.getItem("token"); // Get the token from localStorage
		const formData = new FormData();

		// Append category data to FormData
		formData.append("name", categoryData.name);
		formData.append("description", categoryData.description);
		formData.append("image", categoryData.image); // Append the image file

		try {
			const response = await fetch(
				"http://localhost:5000/api/v1/category/create",
				{
					method: "POST",
					headers: {
						// No need to set Content-Type when using FormData
						Authorization: `Bearer ${token}`, // Include the token in the request
					},
					body: formData,
				}
			);

			const result = await response.json();

			if (!response.ok) {
				// If the response is not ok, reject the promise with the error message
				return rejectWithValue(result.message || "Failed to add category");
			}

			// Return the result if successful
			return result;
		} catch (error) {
			return rejectWithValue(error.message || "Network error");
		}
	}
);

// Initial state
const initialState = {
	categories: [], // Store all categories
	loading: false,
	error: null,
};

const categorySlice = createSlice({
	name: "category",
	initialState,
	reducers: {
		// Any synchronous reducers if needed
	},
	extraReducers: (builder) => {
		builder
			// Handle fetch categories
			.addCase(fetchCategories.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(fetchCategories.fulfilled, (state, action) => {
				state.loading = false;
				state.categories = action.payload; // Store fetched categories
			})
			.addCase(fetchCategories.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload; // Set error message on failure
			})

			// Handle add category
			.addCase(addCategory.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(addCategory.fulfilled, (state, action) => {
				state.loading = false;
				state.categories.push(action.payload); // Add the new category to the state
			})
			.addCase(addCategory.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload; // Set error message on failure
			});
	},
});

export default categorySlice.reducer;
