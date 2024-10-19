import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Mock data for testing
const mockUsers = [{ email: "testuser@example.com", password: "Password123!" }];

// Async thunk for login
export const login = createAsyncThunk(
	"auth/login",
	async ({ email, password }, { rejectWithValue }) => {
		const user = mockUsers.find(
			(user) => user.email === email && user.password === password
		);
		if (user) {
			return { email: user.email };
		} else {
			return rejectWithValue("Invalid email or password");
		}
	}
);

// Async thunk for register
export const register = createAsyncThunk(
	"auth/register",
	async (userData, { rejectWithValue }) => {
		// Simulate checking if the user already exists in the mockUsers array
		const existingUser = mockUsers.find(
			(user) => user.email === userData.email
		);
		if (existingUser) {
			return rejectWithValue("User with this email already exists");
		}

		// If the user doesn't exist, simulate adding them to the mockUsers array
		const newUser = {
			...userData,
			id: mockUsers.length + 1, // Generate a simple ID
		};
		mockUsers.push(newUser);

		// Simulate a successful registration response
		return newUser;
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
