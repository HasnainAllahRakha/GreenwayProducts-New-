import React from "react";
import { Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const PrivateRoute = ({ element }) => {
	const { isAuthenticated } = useSelector((state) => state.auth); // Access the authentication state

	return isAuthenticated ? element : <Navigate to="/admin/login" />; // Redirect to login if not authenticated
};

export default PrivateRoute;
