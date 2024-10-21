import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/reducers/authSlice";
import { Link } from "react-router-dom";
import BackgroundLogin from "../assets/pics/BackgroundLogin.png";
import Logo from "../assets/Logo/Logo.svg";
import ForgotPasswordModal from "../components/Modals/ForgotPasswordModal"; // Import the modal

const Login = () => {
	const [rememberMe, setRememberMe] = useState(false);
	const [isModalOpen, setIsModalOpen] = useState(false); // State for modal
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const dispatch = useDispatch();
	const { loading, error } = useSelector((state) => state.auth);

	const onLogin = (data) => {
		dispatch(login(data));
	};

	const handleForgotPassword = () => {
		setIsModalOpen(true); // Open the modal when "Forget Password?" is clicked
	};

	const closeModal = () => {
		setIsModalOpen(false); // Close the modal
	};

	return (
		<div className="flex h-screen">
			{/* Left Side - Gradient Background */}
			<div
				style={{ backgroundImage: `url(${BackgroundLogin})` }}
				className="hidden lg:flex lg:w-1/2  items-center justify-center p-12"
			>
				<div className="text-center">
					<img
						src={Logo}
						alt="Greenway Products"
						className="w-64 h-auto mb-4"
					/>

					<p className="text-primary mt-2">V 1.0</p>
				</div>
			</div>

			{/* Right Side - Sky Blue Background */}
			<div className="w-full lg:w-1/2 bg-[#E6EEF1] flex items-center justify-center">
				<div className="max-w-md w-full p-8  ">
					<h2 className="text-2xl font-bold text-center text-gray-700 mb-8">
						LOGIN
					</h2>
					<form onSubmit={handleSubmit(onLogin)}>
						<div className="mb-4">
							<label
								htmlFor="username"
								className="block text-text text-sm font-bold mb-2"
							>
								Username
							</label>
							<input
								type="text"
								id="username"
								{...register("username", { required: true })}
								className="w-full px-3 bg-[#E6EEF1] py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
								placeholder="Username"
							/>
						</div>
						<div className="mb-2">
							<label
								htmlFor="password"
								className="block text-text text-sm font-bold mb-2"
							>
								Password
							</label>
							<input
								type="password"
								id="password"
								{...register("password", { required: true })}
								className="w-full px-3 bg-[#E6EEF1] py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
								placeholder="Password"
							/>
						</div>
						<div className="flex items-center justify-between mb-2">
							<div className="flex items-center">
								<input
									type="checkbox"
									id="remember"
									checked={rememberMe}
									onChange={() => setRememberMe(!rememberMe)}
									className="h-4 w-4 bg-[#E6EEF1] text-primary focus:ring-primary border-gray-300 rounded"
								/>
								<label
									htmlFor="remember"
									className="ml-2 block text-sm text-gray-700"
								>
									Remember Me
								</label>
							</div>
							<button
								type="button"
								onClick={handleForgotPassword}
								className="text-sm text-text font-regular hover:underline"
							>
								Forget Password?
							</button>
						</div>
						<button
							type="submit"
							className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
							disabled={loading}
						>
							{loading ? "Logging in..." : "Login"}
						</button>
					</form>
					{error && (
						<p className="mt-4 text-center text-red-500 text-sm">{error}</p>
					)}
					<p className="mt-2 text-center font-regular text-sm text-text">
						Not Registered Yet?{" "}
						<Link
							to="/admin/signUp"
							className="text-primary font-medium hover:underline"
						>
							Request an account
						</Link>
					</p>
				</div>
			</div>

			{/* Forgot Password Modal */}
			<ForgotPasswordModal isOpen={isModalOpen} onClose={closeModal} />
		</div>
	);
};

export default Login;
