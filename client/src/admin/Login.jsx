// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { useDispatch, useSelector } from "react-redux";
// import { login } from "../redux/reducers/authSlice";
// import { Link, useNavigate } from "react-router-dom";
// import BackgroundLogin from "../assets/pics/BackgroundLogin.png";
// import Logo from "../assets/Logo/Logo.svg";
// import ForgotPasswordModal from "../components/Modals/ForgotPasswordModal";
// import { toast } from "react-toastify"; // Import toast for notifications

// import { Eye, EyeOff } from "lucide-react";
// const Login = () => {
// 	const [isModalOpen, setIsModalOpen] = useState(false);
// 	const [showPassword, setShowPassword] = useState(false);
// 	const {
// 		register,
// 		handleSubmit,
// 		formState: { errors },
// 	} = useForm();

// 	const dispatch = useDispatch();
// 	const { loading, error, isAuthenticated } = useSelector(
// 		(state) => state.auth
// 	);
// 	const navigate = useNavigate();

// 	const onLogin = async (data) => {
// 		try {
// 			const resultAction = await dispatch(login(data));
// 			if (login.fulfilled.match(resultAction)) {
// 				// Successful login
// 				navigate("/admin"); // Redirect to /admin on successful login
// 			} else {
// 				// Handle login error
// 				toast.error(resultAction.payload); // Show error notification
// 			}
// 		} catch (error) {
// 			toast.error("Login failed: " + error.message);
// 		}
// 	};

// 	const handleForgotPassword = () => {
// 		setIsModalOpen(true);
// 	};

// 	const closeModal = () => {
// 		setIsModalOpen(false);
// 	};

// 	return (
// 		<div className="flex h-screen">
// 			{/* Left Side - Gradient Background */}
// 			<div
// 				style={{
// 					backgroundImage: `url(${BackgroundLogin})`,
// 					backgroundRepeat: "no-repeat",
// 					backgroundSize: "cover",
// 				}}
// 				className="hidden lg:flex lg:w-1/2 items-center justify-center p-12"
// 			>
// 				<div className="text-center">
// 					<img
// 						src={Logo}
// 						alt="Greenway Products"
// 						className="w-64 h-auto mb-4"
// 					/>
// 					<p className="text-primary mt-2">V 1.0</p>
// 				</div>
// 			</div>

// 			{/* Right Side - Sky Blue Background */}
// 			<div className="w-full lg:w-1/2 bg-[#E6EEF1] flex items-center justify-center">
// 				<div className="max-w-md w-full p-8">
// 					<h2 className="text-2xl font-bold text-center text-gray-700 mb-8">
// 						LOGIN
// 					</h2>
// 					<form onSubmit={handleSubmit(onLogin)}>
// 						<div className="mb-4">
// 							<label
// 								htmlFor="username"
// 								className="block text-text text-sm font-bold mb-2"
// 							>
// 								Username
// 							</label>
// 							<input
// 								type="text"
// 								id="username"
// 								{...register("username", { required: true })}
// 								className="w-full px-3 bg-[#E6EEF1] py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
// 								placeholder="Username"
// 							/>
// 						</div>
// 						<div className="mb-2">
// 							<label
// 								htmlFor="password"
// 								className="block text-text text-sm font-bold mb-2"
// 							>
// 								Password
// 							</label>
// 							<div className="relative">
// 								<input
// 									type={showPassword ? "text" : "password"}
// 									id="password"
// 									{...register("password", { required: true })}
// 									className="w-full px-3 bg-[#E6EEF1] py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
// 									placeholder="Password"
// 								/>
// 								<button
// 									type="button"
// 									onClick={() => setShowPassword(!showPassword)}
// 									className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
// 								>
// 									{showPassword ? (
// 										<EyeOff className="h-5 w-5" />
// 									) : (
// 										<Eye className="h-5 w-5" />
// 									)}
// 								</button>
// 							</div>
// 						</div>
// 						<div className="flex items-center justify-between mb-2">
// 							<button
// 								type="button"
// 								onClick={() => setIsModalOpen(true)}
// 								className="text-sm text-text font-regular hover:underline"
// 							>
// 								Forget Password?
// 							</button>
// 						</div>
// 						<button
// 							type="submit"
// 							className="w-full bg-primary text-white py-2 px-4 rounded-md hover:bg-text focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
// 							disabled={loading}
// 						>
// 							{loading ? "Logging in..." : "Login"}
// 						</button>
// 					</form>
// 					{error && (
// 						<p className="mt-4 text-center text-red-500 text-sm">{error}</p>
// 					)}
// 				</div>
// 			</div>

// 			{/* Forgot Password Modal */}
// 			<ForgotPasswordModal
// 				isOpen={isModalOpen}
// 				onClose={() => setIsModalOpen(false)}
// 			/>
// 		</div>
// 	);
// };

// export default Login;
