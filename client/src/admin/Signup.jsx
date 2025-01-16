// import React, { useState } from "react";
// import { useEffect } from "react";
// import { useForm } from "react-hook-form";
// import Logo from "../assets/Logo/Logo.svg";
// import { Link } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { register } from "../redux/reducers/authSlice";
// import BackgroundLogin from "../assets/pics/BackgroundLogin.png";
// import { useNavigate } from "react-router-dom";
// import { Eye, EyeOff } from "lucide-react";

// const Signup = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const dispatch = useDispatch();
//   const { loading, error, user, isAuthenticated } = useSelector(
//     (state) => state.auth
//   );
//   const navigate = useNavigate();

//   const {
//     register: formRegister,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();
//   useEffect(() => {
//     if (isAuthenticated) {
//       navigate("/admin");
//     }
//   }, [isAuthenticated, navigate]);
//   const onSubmit = (data) => {
//     dispatch(
//       register({
//         fullName: data.fullName,
//         username: data.username,
//         email: data.email,
//         password: data.password,
//         contactNumber: data.contactNumber,
//         gender: data.gender,
//         address: data.address,
//         dateOfBirth: data.dateOfBirth,
//       })
//     )
//       .unwrap()
//       .catch((error) => {
//         // Handle registration error if needed
//         console.error("Registration failed:", error);
//       });
//   };

//   return (
//     <div className="flex h-screen">
//       {/* Left Side - Gradient Background */}
//       <div
//         style={{
//           backgroundImage: `url(${BackgroundLogin})`,
//           backgroundRepeat: "no-repeat",
//           backgroundSize: "cover",
//         }}
//         className="hidden lg:flex lg:w-1/2 items-center justify-center p-12"
//       >
//         <div className="text-center">
//           <img
//             src={Logo}
//             alt="Greenway Products"
//             className="w-64 h-auto mb-4"
//           />
//           <p className="text-primary mt-2">V 1.0</p>
//         </div>
//       </div>

//       {/* Right Side - Signup Form */}
//       <div className="w-full lg:w-1/2 bg-[#E6EEF1] flex items-center justify-center p-4 md:p-3 overflow-hidden">
//         <div className="max-w-md w-full bg-[#E6EEF1] p-8 ">
//           <h2 className="text-2xl font-bold text-center text-text">SIGNUP</h2>
//           <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//             <div>
//               <label
//                 htmlFor="username"
//                 className="block text-text text-sm font-bold mb-2"
//               >
//                 Username
//               </label>
//               <input
//                 id="username"
//                 className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                   errors.username ? "border-red-500" : "border-gray-300"
//                 } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                 type="text"
//                 placeholder="Username"
//                 {...formRegister("username", {
//                   required: "Username is required", // Error message for required
//                   validate: {
//                     isLowercase: (value) => {
//                       if (value === value.toLowerCase()) {
//                         return true; // Validation passed
//                       }
//                       return "Username must be in lowercase"; // Error message for lowercase validation
//                     },
//                   },
//                 })}
//               />
//               {/* Display error message if validation fails */}
//               {errors.username && (
//                 <span className="text-red-500 text-sm">
//                   {errors.username.message}
//                 </span>
//               )}
//             </div>

//             <div>
//               <label
//                 htmlFor="fullName"
//                 className="block text-text text-sm font-bold mb-2"
//               >
//                 Full Name
//               </label>
//               <input
//                 id="fullName"
//                 className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                   errors.fullName ? "border-red-500" : "border-gray-300"
//                 } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                 type="text"
//                 placeholder="Full Name"
//                 {...formRegister("fullName", { required: true })}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-text text-sm font-bold mb-2"
//               >
//                 Email Address
//               </label>
//               <input
//                 id="email"
//                 className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                   errors.email ? "border-red-500" : "border-gray-300"
//                 } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                 type="email"
//                 placeholder="Email Address"
//                 {...formRegister("email", { required: true })}
//               />
//             </div>

//             <div>
//               <label
//                 htmlFor="password"
//                 className="block text-text text-sm font-bold mb-2"
//               >
//                 Password
//               </label>
//               <div className="relative">
//                 <input
//                   id="password"
//                   type={showPassword ? "text" : "password"}
//                   className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                     errors.password ? "border-red-500" : "border-gray-300"
//                   } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                   placeholder="Password"
//                   {...formRegister("password", {
//                     required: true,
//                     minLength: {
//                       value: 8,
//                       message: "Password must be at least 8 characters long",
//                     },
//                     pattern: {
//                       value:
//                         /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*\d)[A-Za-z\d!@#$%^&*]{8,}$/,
//                       message:
//                         "Password must contain at least one uppercase letter, one special character, and one digit",
//                     },
//                   })}
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
//                 >
//                   {showPassword ? (
//                     <EyeOff className="h-5 w-5" />
//                   ) : (
//                     <Eye className="h-5 w-5" />
//                   )}
//                 </button>
//               </div>
//               {/* {errors.password && (
// 								<p className="text-red-500 text-xs mt-1">
// 									{errors.password.message}
// 								</p>
// 							)} */}
//             </div>

//             <div className="flex flex-col md:flex-row md:space-x-4">
//               <div className="w-full md:w-1/2">
//                 <label
//                   htmlFor="contactNumber"
//                   className="block text-text text-sm font-bold mb-2"
//                 >
//                   Phone Number
//                 </label>
//                 <input
//                   id="contactNumber"
//                   className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                     errors.contactNumber ? "border-red-500" : "border-gray-300"
//                   } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                   type="tel"
//                   placeholder="Phone Number"
//                   {...formRegister("contactNumber", {
//                     required: "Phone number is required",
//                     pattern: {
//                       value: /^[0-9]{11}$/,
//                       message: "Phone number must be exactly 11 digits",
//                     },
//                     minLength: {
//                       value: 11,
//                       message: "Phone number must be 11 digits long",
//                     },
//                     maxLength: {
//                       value: 11,
//                       message: "Phone number must be 11 digits long",
//                     },
//                   })}
//                 />
//                 {errors.contactNumber && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.contactNumber.message}
//                   </p>
//                 )}
//               </div>
//               <div className="w-full md:w-1/2 mt-4 md:mt-0">
//                 <label
//                   htmlFor="address"
//                   className="block text-text text-sm font-bold mb-2"
//                 >
//                   Address
//                 </label>
//                 <input
//                   id="address"
//                   className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                     errors.address ? "border-red-500" : "border-gray-300"
//                   } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                   type="text"
//                   placeholder="Address"
//                   {...formRegister("address", { required: true })}
//                 />
//               </div>
//             </div>

//             <div className="flex flex-row space-x-4">
//               <div className="w-1/2">
//                 <label
//                   htmlFor="gender"
//                   className="block text-text text-sm font-bold mb-2"
//                 >
//                   Gender
//                 </label>
//                 <select
//                   id="gender"
//                   className={`text-sm w-full px-3 py-2 border border-solid font-regular ${
//                     errors.gender ? "border-red-500" : "border-gray-300"
//                   } rounded-md focus:outline-none focus:ring-1 focus:ring-primary`}
//                   {...formRegister("gender", { required: true })}
//                 >
//                   <option value="" disabled selected>
//                     Select Gender
//                   </option>
//                   <option value="Male">Male</option>
//                   <option value="Female">Female</option>
//                 </select>
//               </div>
//               <div className="w-1/2">
//                 <label
//                   htmlFor="dateOfBirth"
//                   className="block text-text text-sm font-bold mb-2"
//                 >
//                   Date of Birth
//                 </label>
//                 <input
//                   id="dateOfBirth"
//                   className="text-sm w-full px-3 py-2 border border-solid font-regular border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
//                   type="date"
//                   {...formRegister("dateOfBirth", {
//                     required: "Date of birth is required",
//                     validate: (value) => {
//                       const dob = new Date(value);
//                       const today = new Date();
//                       let age = today.getFullYear() - dob.getFullYear();
//                       const monthDiff = today.getMonth() - dob.getMonth();

//                       if (
//                         monthDiff < 0 ||
//                         (monthDiff === 0 && today.getDate() < dob.getDate())
//                       ) {
//                         age--;
//                       }

//                       return age >= 18 || "You must be at least 18 years old";
//                     },
//                   })}
//                 />
//                 {errors.dateOfBirth && (
//                   <p className="text-red-500 text-sm mt-1">
//                     {errors.dateOfBirth.message}
//                   </p>
//                 )}
//               </div>
//             </div>

//             <button
//               className="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
//               type="submit"
//               disabled={loading}
//             >
//               {loading ? "Signing up..." : "Signup"}
//             </button>

//             {/* Error and success messages */}
//             <div className="text-center">
//               {(errors.fullName?.type === "required" ||
//                 errors.email?.type === "required" ||
//                 errors.password?.type === "required" ||
//                 errors.contactNumber?.type === "required" ||
//                 errors.address?.type === "required" ||
//                 errors.username?.type === "required" ||
//                 errors.gender?.type === "required") && (
//                 <span className="text-sm font-medium text-red-500">
//                   All fields are required
//                 </span>
//               )}

//               {errors.password?.type === "pattern" && (
//                 <span className="text-sm font-medium text-red-500">
//                   {errors.password.message}
//                 </span>
//               )}
//               {errors.password?.type === "minLength" && (
//                 <span className="text-sm font-medium text-red-500">
//                   {errors.password.message}
//                 </span>
//               )}

//               {error && (
//                 <span className="text-sm font-medium text-red-500">
//                   {error}
//                 </span>
//               )}
//               {loading && <p>Registering...</p>}
//               {user && (
//                 <span className="text-sm font-medium text-green-500">
//                   Registered successfully! Welcome, {user.email}
//                 </span>
//               )}
//             </div>

//             <p className="mt-4 text-center text-sm text-gray-600">
//               Already have an account?{" "}
//               <Link to="/admin/login" className="text-primary hover:underline">
//                 Login
//               </Link>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// // export default Signup;



// <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-6">


           
//           </form>