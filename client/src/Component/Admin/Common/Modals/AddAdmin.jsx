import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Shield, X, Save, Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import  {addUser} from "../../../../Urls"
import config from "../../../../Config/config"


const AddAdminModal = ({ isOpen, onClose, onAddUser }) => {
  const GWT_Token = localStorage.getItem("GWT_Token");
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      username: "",
      fullName: "",
      email: "",
      password: "",
      contactNumber: "",
      address: "",
      gender: "",
      dateOfBirth: "",
    },
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const addUser = async (userData) => {
    const response = await fetch(`${config.baseUrl}/api/v1/admin/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GWT_Token}`,
      },
      body: JSON.stringify(userData),
    });
  
    if (!response.ok) {
      throw new Error("Failed to add user");
    }
  
    return response.json();
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await addUser(data);
      toast.success("Admin added successfully!");
      reset();
      onClose();
    } catch (error) {
      toast.error(`Failed to add admin: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-900 rounded-lg w-full max-w-3xl shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-white">Add Admin</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-4 space-y-6">
          <div className="space-y-4">
            <div className="flex gap-5 w-full">
              <FormInput
                label="Username"
                id="username"
                placeholder="Username"
                register={register("username", {
                  required: "Username is required",
                  validate: (value) =>
                    value === value.toLowerCase() ||
                    "Username must be lowercase",
                })}
                error={errors.username}
              />

              <FormInput
                label="Full Name"
                id="fullName"
                placeholder="Full Name"
                register={register("fullName", {
                  required: "Full name is required",
                })}
                error={errors.fullName}
              />
            </div>

            <div className="flex gap-5 w-full">
              <FormInput
                label="Email Address"
                id="email"
                type="email"
                placeholder="Email Address"
                register={register("email", { required: "Email is required" })}
                error={errors.email}
              />

              <PasswordInput
                label="Password"
                id="password"
                placeholder="Password"
                showPassword={showPassword}
                toggleShowPassword={() => setShowPassword(!showPassword)}
                register={register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                  pattern: {
                    value: /^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*\d).{8,}$/,
                    message:
                      "Password must contain an uppercase letter, a special character, and a digit",
                  },
                })}
                error={errors.password}
              />
            </div>
            <div className="flex gap-5 w-full">
              <FormInput
                label="Phone Number"
                id="contactNumber"
                type="tel"
                placeholder="Phone Number"
                register={register("contactNumber", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^[0-9]{11}$/,
                    message: "Phone number must be exactly 11 digits",
                  },
                })}
                error={errors.contactNumber}
              />

              <FormInput
                label="Address"
                id="address"
                placeholder="Address"
                register={register("address", {
                  required: "Address is required",
                })}
                error={errors.address}
              />
            </div>
            <div className="flex gap-5 w-full">
              <SelectInput
                label="Gender"
                id="gender"
                options={[
                  { value: "", label: "Select Gender", disabled: true },
                  { value: "Male", label: "Male" },
                  { value: "Female", label: "Female" },
                ]}
                register={register("gender", {
                  required: "Gender is required",
                })}
                error={errors.gender}
              />

              <FormInput
                label="Date of Birth"
                id="dateOfBirth"
                type="date"
                register={register("dateOfBirth", {
                  required: "Date of birth is required",
                  validate: (value) => {
                    const dob = new Date(value);
                    const age = new Date().getFullYear() - dob.getFullYear();
                    return age >= 18 || "You must be at least 18 years old";
                  },
                })}
                error={errors.dateOfBirth}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Admin"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FormInput = ({
  label,
  id,
  type = "text",
  placeholder,
  register,
  error,
}) => (
  <div className="w-full">
    <label htmlFor={id} className="block text-sm font-bold mb-2 text-white">
      {label}
    </label>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      className={`text-sm w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 ${
        error ? "border-red-500" : "border-gray-300"
      }`}
      {...register}
    />
    {error && <span className="text-red-500 text-sm">{error.message}</span>}
  </div>
);

const PasswordInput = ({
  label,
  id,
  placeholder,
  showPassword,
  toggleShowPassword,
  register,
  error,
}) => (
  <div className="w-full">
    <label htmlFor={id} className="block text-sm font-bold mb-2 text-white">
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        type={showPassword ? "text" : "password"}
        placeholder={placeholder}
        className={`text-sm w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        }`}
        {...register}
      />
      <button
        type="button"
        onClick={toggleShowPassword}
        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
      >
        {showPassword ? (
          <EyeOff className="w-5 h-5" />
        ) : (
          <Eye className="w-5 h-5" />
        )}
      </button>
    </div>
    {error && <span className="text-red-500 text-sm">{error.message}</span>}
  </div>
);

const SelectInput = ({ label, id, options, register, error }) => (
  <div className="w-full">
    <label htmlFor={id} className="block text-sm font-bold mb-2 text-white">
      {label}
    </label>
    <select
      id={id}
      className={`text-sm w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 ${
        error ? "border-red-500" : "border-gray-300"
      }`}
      {...register}
    >
      {options.map(({ value, label, disabled }) => (
        <option key={value} value={value} disabled={disabled}>
          {label}
        </option>
      ))}
    </select>
    {error && <span className="text-red-500 text-sm">{error.message}</span>}
  </div>
);

export default AddAdminModal;
