import React, { useState } from "react";
import Logo from "../assets/Logo/Logo.svg";
import { useForm } from "react-hook-form";
import ForgotPasswordModal from "../components/Modals/ForgotPasswordModal";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../redux/reducers/authSlice"; // Import the login thunk

const Login = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const dispatch = useDispatch();
	const { loading, error } = useSelector((state) => state.auth); // Get login state from Redux

	const onLogin = (data) => {
		// Dispatch the login action
		dispatch(login(data));
	};

	return (
		<div className="h-screen w-screen bg-white flex flex-col md:flex-row md:justify-evenly space-y-10 my-20 md:m-0 items-center px-6 md:px-8">
			{/* Logo on the left */}
			<div className="md:w-1/3 max-w-lg w-1/2 flex justify-start md:ml-16 md:mb-0 mb-10">
				<img src={Logo} alt="Logo" className="w-[300px] h-auto" />
			</div>

			{/* Horizontal divider for small screens */}
			<div className="block md:hidden w-full border-b border-gray-300 px-20"></div>

			{/* Vertical divider for medium and larger screens */}
			<div className="hidden md:block h-2/3 border-l border-gray-300"></div>

			{/* Login form */}
			<div className="md:w-1/3 max-w-sm w-full md:ml-8 md:mb-0 mb-48">
				<h1 className="text-3xl font-medium mb-5 text-primary w-full text-center">
					Login
				</h1>
				<form onSubmit={handleSubmit(onLogin)}>
					<input
						className={`text-sm w-full px-4 py-2 border border-solid ${
							errors.email ? "border-red-500" : "border-gray-300"
						} rounded`}
						type="email"
						placeholder="Email Address"
						{...register("email", { required: true })}
					/>
					<input
						className={`text-sm w-full px-4 py-2 border border-solid ${
							errors.password ? "border-red-500" : "border-gray-300"
						} rounded mt-4`}
						type="password"
						placeholder="Password"
						{...register("password", { required: true })}
					/>
					<div className="mt-4 flex justify-between font-medium text-sm">
						<label className="flex text-text hover:text-slate-600 cursor-pointer">
							<input className="mr-1" type="checkbox" />
							<span>Remember Me</span>
						</label>
						<button
							type="button"
							onClick={() => setIsModalOpen(true)}
							className="text-primary hover:text-text hover:underline hover:underline-offset-4"
						>
							Forgot Password?
						</button>
					</div>

					<div className="text-center md:text-left">
						<button
							className="mt-4 bg-primary hover:bg-text px-4 py-2 w-[100px] text-white uppercase rounded text-xs tracking-wider"
							type="submit"
							disabled={loading} // Disable button while loading
						>
							{loading ? "Logging in..." : "Login"}
						</button>
					</div>

					{/* Show error message if there's an error */}
					{error && (
						<div className="flex w-full h-auto flex-col text-md font-medium text-red-500 items-center py-2">
							<span>{error}</span>
						</div>
					)}

					<div className="flex w-auto h-auto flex-col text-md font-medium text-red-500 items-start justify-start py-2">
						{(errors.email || errors.password) && (
							<span className="text-sm font-medium text-start">
								All fields are required
							</span>
						)}
					</div>
				</form>
				<div className="mt-4 font-regular text-sm text-slate-500 text-center md:text-left">
					Don&apos;t have an account?{" "}
					<Link
						to={"/admin/signup"}
						className="text-red-600 hover:underline hover:underline-offset-4"
					>
						Signup
					</Link>
				</div>
			</div>
			<ForgotPasswordModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
			/>
		</div>
	);
};

export default Login;
