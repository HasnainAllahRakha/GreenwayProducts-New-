import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock data for testing
const mockUsers = [{ username: "userexample", password: "Password123!" }];

// Async thunk for login
export const login = createAsyncThunk(
	"auth/login",
	async ({ username, password }, { rejectWithValue }) => {
		const user = mockUsers.find(
			(user) => user.username === username && user.password === password
		);
		if (user) {
			return { username: user.username };
		} else {
			return rejectWithValue("Invalid username or password");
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
	},
	reducers: {
		logout: (state) => {
			state.user = null;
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
				state.user = action.payload;
			})
			.addCase(login.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			})
			// Handle register
			.addCase(register.pending, (state) => {
				state.loading = true;
				state.error = null;
			})
			.addCase(register.fulfilled, (state, action) => {
				state.loading = false;
				state.user = action.payload;
			})
			.addCase(register.rejected, (state, action) => {
				state.loading = false;
				state.error = action.payload;
			});
	},
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
