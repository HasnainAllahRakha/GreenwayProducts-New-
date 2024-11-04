import React, { useState, useEffect, useRef } from "react";
import Form from "../../assets/Form.png";
import achievement from "../../assets/achievement.png";
import smallFactory from "../../assets/smallFactory.png";
import trust from "../../assets/trust.png";
import { useForm } from "react-hook-form";

const ContactForm = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    defaultValues: {
      product: "",
      fullName: "",
      phoneNumber: "",
      email: "",
      message: "",
      address: "",
    },
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          "https://greenway-backend.onrender.com/api/v1/product"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        console.log(data.data);
        setProducts(data.data);
        setFilteredProducts(data.data.slice(0, 5));
      } catch (error) {
        console.error("Error fetching products:", error);
        setErrorMessage("Failed to load products");
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const results = products
      .filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 5);
    setFilteredProducts(results);
  }, [searchTerm, products]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setSelectedProduct(e.target.value);
    setIsDropdownOpen(true);
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product.name);
    setValue("product", product._id);
    setIsDropdownOpen(false);
  };

  const onSubmit = async (data) => {
    console.log("Submitting data:", data);
    try {
      const response = await fetch(
        "https://greenway-backend.onrender.com/api/v1/quotation/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to submit the form");
      }

      const responseData = await response.json();
      console.log(responseData);

      reset();
      setSuccessMessage("Quote submitted successfully!");
      setErrorMessage("");
      setSelectedProduct("");

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      setErrorMessage("An error occurred while submitting the form.");
      console.error("Error:", error);
    }
  };

  return (
    <div
      className="relative mt-[100px]"
      style={{
        backgroundImage: `url(${Form})`,
      }}
    >
      <div
        className="absolute top-0 left-1/2 transform -translate-x-1/2 w-11/12 sm:w-5/6 bg-[#323232] text-white py-4 sm:py-6 z-10 rounded-lg"
        style={{ marginTop: "clamp(-120px, -15vw, -80px)" }}
      >
        <div className="container mx-auto flex justify-around items-center flex-row w-full px-2 sm:px-4 md:px-8 gap-2 sm:gap-4">
          <div className="text-center flex flex-col items-center min-w-[80px] sm:min-w-fit">
            <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-1 sm:mb-2">
              <img
                src={smallFactory}
                alt="Factory"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base font-regular leading-tight">
                STATE-OF-THE-ART
              </p>
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base font-regular leading-tight">
                PRODUCTION
              </p>
            </div>
          </div>

          <div className="text-center flex flex-col items-center min-w-[80px] sm:min-w-fit">
            <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-1 sm:mb-2">
              <img
                src={achievement}
                alt="Achievement"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base font-regular leading-tight">
                TRUSTED BY
              </p>
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base font-regular leading-tight">
                THOUSANDS
              </p>
            </div>
          </div>

          <div className="text-center flex flex-col items-center min-w-[80px] sm:min-w-fit">
            <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-1 sm:mb-2">
              <img
                src={trust}
                alt="Quality Assurance"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="space-y-0.5">
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base font-regular leading-tight">
                QUALITY ASSURANCE
              </p>
              <p className="text-[10px] xs:text-xs sm:text-sm md:text-base font-regular leading-tight">
                GUARANTEED
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:py-12 flex flex-wrap items-center">
        <div className="w-full lg:w-1/2 pr-0 lg:pr-8 mb-8 lg:mb-0 flex flex-col justify-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-4 mt-[100px] lg:mt-0 md:text-start text-center">
            GET FREE QUOTE
          </h2>
          <p className="text-[20px] md:text-justify font-regular text-center">
            We take pride in manufacturing our own high-quality cleaning
            products. Whether you need specific quantities, custom orders, or
            bulk purchases, we're here to cater to your needs. Fill out the form
            below to request a personalized quote, and let us help you find the
            perfect cleaning solutions for your business or home.
          </p>
        </div>

        <div className="w-full lg:w-1/2 mb-2 mt-20">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-4 relative" ref={dropdownRef}>
                <input
                  type="text"
                  value={selectedProduct}
                  onChange={handleSearch}
                  onClick={() => setIsDropdownOpen(true)}
                  placeholder="Search for a product"
                  className="w-full p-2 border border-1 border-black rounded bg-white"
                />
                {isDropdownOpen && (
                  <ul className="absolute z-10 w-full bg-white border border-gray-300 mt-1 max-h-60 overflow-auto">
                    {filteredProducts.map((product) => (
                      <li
                        key={product._id}
                        onClick={() => handleSelectProduct(product)}
                        className="p-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {product.name}
                      </li>
                    ))}
                  </ul>
                )}
                <input
                  type="hidden"
                  {...register("product", {
                    required: "Please select a product",
                  })}
                />
                {errors.product && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.product.message}
                  </p>
                )}
              </div>

              <div className="flex mb-4 space-x-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  {...register("fullName", {
                    required: "Full Name is required",
                  })}
                  className="w-1/2 p-2 border rounded border-1 border-black placeholder-black"
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.fullName.message}
                  </p>
                )}
                <input
                  type="tel"
                  placeholder="Phone No"
                  {...register("phoneNumber", {
                    required: "Phone Number is required",
                    pattern: {
                      value: /^[0-9]{11}$/,
                      message: "Phone number must be 11 digits",
                    },
                  })}
                  className="w-1/2 p-2 border border-1 border-black rounded placeholder-black"
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <input
                  type="email"
                  placeholder="Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                      message: "Invalid email address",
                    },
                  })}
                  className="w-full p-2 border border-1 border-black rounded placeholder-black"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Address"
                  {...register("address", {
                    required: "Address is required",
                    maxLength: {
                      value: 75,
                      message: "Address cannot be more than 75 characters",
                    },
                  })}
                  className="w-full p-2 border border-1 border-black rounded placeholder-black"
                />
                {errors.address && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.address.message}
                  </p>
                )}
              </div>

              <div className="mb-4">
                <textarea
                  placeholder="Message.."
                  {...register("message")}
                  rows={4}
                  className="w-full p-2 border border-1 border-black rounded placeholder-black"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-primary font-bold h-[45px] sm:w-auto  hover:bg-blue-500 text-white py-2 px-6 rounded lg:w-2/4"
              >
                SUBMIT
              </button>

              {successMessage && (
                <p className="text-green-500 mt-2">{successMessage}</p>
              )}
              {errorMessage && (
                <p className="text-red-500 mt-2">{errorMessage}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
