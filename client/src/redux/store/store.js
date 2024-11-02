import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../reducers/authSlice";
import categoryReducer from "../reducers/categorySlice";
import subCategoryReducer from "../reducers/subCategorySlice";
import userPermissionsReducer from "../reducers/userRoleSlice";
// Import your categorySlice

export const store = configureStore({
	reducer: {
		auth: authReducer, // Handles authentication
		category: categoryReducer, // Handles categories
		subCategory: subCategoryReducer,
		userPermissions: userPermissionsReducer,
	},
});
