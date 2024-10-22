import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Cookies from "js-cookie"; // Import js-cookie

// Async thunk for login
export const login = createAsyncThunk(
	"auth/login",
	async ({ username, password }, { rejectWithValue }) => {
		try {
			const response = await fetch("http://localhost:5000/api/v1/auth/login", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ username, password }), // Send credentials
			});

			const data = await response.json(); // Parse JSON response

			if (response.ok) {
				// If the login is successful, return the token, message, and user data
				return {
					token: data.token,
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
			const response = await fetch(
				"http://localhost:5000/api/v1/admin/register",
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(userData), // Send the user data as a JSON string
				}
			);

			const result = await response.json();

			if (!response.ok) {
				// Handle non-200 status codes
				return rejectWithValue(result.message || "Registration failed");
			}

			// Return the token and user data if successful
			return {
				token: result.token,
				user: result.data,
			};
		} catch (error) {
			// Handle any network or server errors
			return rejectWithValue(error.message || "Something went wrong");
		}
	}
);

const authSlice = createSlice({
	name: "auth",
	initialState: {
		user: null,
		loading: false,
		error: null,
		isAuthenticated: false,
	},
	reducers: {
		logout: (state) => {
			state.user = null;
			state.isAuthenticated = false; // Set authentication status to false
			Cookies.remove("token"); // Remove the token from cookies
			// Clear user data from local storage
			localStorage.removeItem("token");
			localStorage.removeItem("username");
			localStorage.removeItem("email");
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
				state.isAuthenticated = true; // Set authentication status to true
				Cookies.set("token", action.payload.token, { expires: 3 }); // Store token in cookies, expires in 3 days

				// Store token, username, and email in local storage
				localStorage.setItem("token", action.payload.token);
				localStorage.setItem("username", action.payload.user.username); // Adjust based on your user data structure
				localStorage.setItem("email", action.payload.user.email); // Adjust based on your user data structure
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
				state.isAuthenticated = true; // Set authentication status to true
				Cookies.set("token", action.payload.token, { expires: 3 }); // Store token in cookies, expires in 3 days

				// Store token, username, and email in local storage
				localStorage.setItem("token", action.payload.token);
				localStorage.setItem("username", action.payload.user.username); // Adjust based on your user data structure
				localStorage.setItem("email", action.payload.user.email); // Adjust based on your user data structure
			})
			.addCase(register.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload; // Set error message on failed registration
			});
	},
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
