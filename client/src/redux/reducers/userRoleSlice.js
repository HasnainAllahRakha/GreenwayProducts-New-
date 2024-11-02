import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
	permissions: {},
	isLoading: false,
	error: null,
};

export const fetchUserPermissions = createAsyncThunk(
	"userPermissions/fetchUserPermissions",
	async () => {
		try {
			const response = await fetch(
				"https://greenway-backend.onrender.com/api/v1/permission/by-admin",
				{
					headers: {
						Authorization: `Bearer ${localStorage.getItem("token")}`, // Replace with your token storage method
					},
				}
			);
			const data = await response.json();
			return data.permission;
			console.log(data.permission);
		} catch (error) {
			throw error;
		}
	}
);

const userPermissionsSlice = createSlice({
	name: "userPermissions",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchUserPermissions.pending, (state) => {
				state.isLoading = true;
				state.error = null;
			})
			.addCase(fetchUserPermissions.fulfilled, (state, action) => {
				state.isLoading = false;
				state.permissions = action.payload;
				console.log("Fetched permissions:", action.payload); // Log the fetched permissions
			})
			.addCase(fetchUserPermissions.rejected, (state, action) => {
				state.isLoading = false;
				state.error = action.error.message;
				console.error("Error fetching permissions:", action.error.message);
			});
	},
});

export default userPermissionsSlice.reducer;
export const userPermissionsActions = userPermissionsSlice.actions;
