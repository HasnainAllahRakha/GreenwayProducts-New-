import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../reducers/authSlice";
import categoryReducer from "../reducers/categorySlice"; // Import your categorySlice

export const store = configureStore({
	reducer: {
		auth: authReducer, // Handles authentication
		category: categoryReducer, // Handles categories
	},
});
