import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import config from "../../Config/config";

// Async thunk for login

export const login = createAsyncThunk(
	"auth/login",
	async ({ username, password }, { rejectWithValue }) => {
		try {
			const response = await fetch(`${config.baseUrl}/api/v1/auth/login`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ username, password }), // Send credentials
			});

			const data = await response.json(); // Parse JSON response

			if (response.ok) {
				// If login is successful, return the GWP_Token and user data
				return {
					GWP_Token: data.GWP_Token,
					message: data.message,
					user: data.data, // Include user data from the response
				};
			} else {
				// Handle error response from the server
				return rejectWithValue(data.message || "Login failed");
			}
		} catch (error) {
			// Handle network errors
			return rejectWithValue("Network error: " + error.message);
		}
	}
);

// Async thunk for register
export const register = createAsyncThunk(
	"auth/register",
	async (userData, { rejectWithValue }) => {
		try {
			const response = await fetch(`${config.baseUrl}/api/v1/admin/register`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(userData), // Send the user data as a JSON string
			});

			const result = await response.json();

			if (!response.ok) {
				// Handle non-200 status codes
				return rejectWithValue(result.message || "Registration failed");
			}

			// Return the GWP_Token and user data if successful
			return {
				GWP_Token: result.GWP_Token,
				user: result.data,
			};
		} catch (error) {
			// Handle any network or server errors
			return rejectWithValue(error.message || "Something went wrong");
		}
	}
);

// Initial state, check for existing GWP_Token and user data in localStorage
const initialState = {
	user: localStorage.getItem("user")
		? JSON.parse(localStorage.getItem("user"))
		: null,
	GWP_Token: localStorage.getItem("GWP_Token") || null,
	loading: false,
	error: null,
	isAuthenticated: !!localStorage.getItem("GWP_Token"), // If GWP_Token exists, set as authenticated
};

const authSlice = createSlice({
	name: "auth",
	initialState,
	reducers: {
		logout: (state) => {
			state.user = null;
			state.isAuthenticated = false; // Set authentication status to false

			localStorage.removeItem("GWP_Token");
			localStorage.removeItem("user"); // Remove the entire user object from localStorage
		},
		setUserDataFromLocalStorage: (state) => {
			// This reducer updates the state with localStorage data on app load
			const GWP_Token = localStorage.getItem("GWP_Token");
			const user = localStorage.getItem("user");

			if (GWP_Token && user) {
				state.user = JSON.parse(user); // Parse the stored user object
				state.GWP_Token = GWP_Token;
				state.isAuthenticated = true;
			}
		},
	},
	extraReducers: (builder) => {
		builder
			// Handle login
			.addCase(login.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(login.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload.user; // Store user data in the state
				state.GWP_Token = action.payload.GWP_Token;
				state.isAuthenticated = true; // Set authentication status to true

				// Store GWP_Token and the entire user object in local storage
				localStorage.setItem("GWP_Token", action.payload.GWP_Token);
				localStorage.setItem("user", JSON.stringify(action.payload.user)); // Store the entire user object as a JSON string
			})
			.addCase(login.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload; // Set error message on failed login
			})
			// Handle register
			.addCase(register.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(register.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload.user; // Store user data in the state
				state.GWP_Token = action.payload.GWP_Token;
				state.isAuthenticated = true; // Set authentication status to true

				// Store GWP_Token and the entire user object in local storage
				localStorage.setItem("GWP_Token", action.payload.GWP_Token);
				localStorage.setItem("user", JSON.stringify(action.payload.user)); // Store the entire user object as a JSON string
			})
			.addCase(register.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload; // Set error message on failed registration
			});
	},
});

export const { logout, setUserDataFromLocalStorage } = authSlice.actions;

export default authSlice.reducer;
