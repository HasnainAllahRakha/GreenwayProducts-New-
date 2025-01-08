import React, { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import config from "../../../Config/config";

//Images
import Form from "/User/Common/ContactForm/Form.png";
import achievement from "/User/Common/ContactForm/achievement.png";
import smallFactory from "/User/Common/ContactForm/smallFactory.png";
import trust from "/User/Common/ContactForm/trust.png";

const ContactForm = () => {
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProductSelected, setIsProductSelected] = useState(false);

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
        const response = await fetch(`${config.baseUrl}/api/v1/product`);
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        const data = await response.json();
        // console.log(data.data);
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
    setIsProductSelected(true); // Disable input after selection
  };

  const onSubmit = async (data) => {
    // console.log("Submitting data:", data);
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/quotation/create`,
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
      // console.log(responseData);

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
      className=""
      style={{
        backgroundImage: `url(${Form})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="relative">
        {/* Stats Banner */}
        <div
          className="w-[90%] bg-[#323232] text-white py-4 sm:py-6 rounded-lg top-[-65px] sm:top-[-125px] absolute"
          style={{ left: "5%" }}
        >
          <div className="flex justify-around items-center flex-row w-full px-2 sm:px-4 md:px-8 gap-2 sm:gap-4">
            {[
              {
                title: ["STATE-OF-THE-ART", "PRODUCTION"],
                icon: smallFactory,
              },
              { title: ["TRUSTED BY", "THOUSANDS"], icon: achievement },
              {
                title: ["QUALITY ASSURANCE", "GUARANTEED"],
                icon: trust,
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center flex flex-col items-center min-w-[80px] sm:min-w-fit"
              >
                <div className="w-8 h-8 xs:w-10 xs:h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto mb-1 sm:mb-2">
                  <img
                    src={item.icon}
                    alt=""
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="space-y-0.5">
                  {item.title.map((line, i) => (
                    <p key={i} className="content leading-tight">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="px-7 md:px-10 lg:px-14 py-[50px] pt-[77px] lg:py-[80px] lg:pt-[150px]">
          <div className="flex flex-col lg:flex-row items-center container_difference">
            {/* Left Column */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-6">
              <h2 className="heading text-center lg:text-start">
                GET FREE QUOTE
              </h2>
              <p className="content lg:text-justify">
                We take pride in manufacturing our own high-quality cleaning
                products. Whether you need specific quantities, custom orders,
                or bulk purchases, we're here to cater to your needs. Fill out
                the form below to request a personalized quote, and let us help
                you find the perfect cleaning solutions for your business or
                home.
              </p>
            </div>

            {/* Right Column - Form */}
            <div className="w-full lg:w-1/2">
              <div className="bg-white p-4 sm:p-6 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {/* Product Search */}
                  <div className="relative" ref={dropdownRef}>
                    <input
                      type="text"
                      value={selectedProduct}
                      onChange={handleSearch}
                      onClick={() =>
                        !isProductSelected && setIsDropdownOpen(true)
                      }
                      placeholder="Search For A Product"
                      className="w-full p-2 border border-black rounded bg-white inputfield"
                      readOnly={isProductSelected} // Prevent typing after selection
                    />

                    {isDropdownOpen && (
                      <ul className="absolute z-10 w-full bg-white border border-gray-300 mt-1 max-h-60 overflow-auto rounded">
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

                    {isProductSelected && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProduct("");
                          setValue("product", "");
                          setIsProductSelected(false);
                        }}
                        className="absolute right-2 top-2 text-gray-500 hover:text-black"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {/* Name and Phone */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="w-full sm:w-1/2">
                      <input
                        type="text"
                        placeholder="Full Name"
                        {...register("fullName", {
                          required: "Full Name is required",
                        })}
                        className="w-full inputfield border border-black rounded placeholder-black capitalize"
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>
                    <div className="w-full sm:w-1/2">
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
                        className="w-full inputfield border border-black rounded placeholder-black"
                      />
                      {errors.phoneNumber && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.phoneNumber.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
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
                    className="w-full inputfield border border-black rounded placeholder-black"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.email.message}
                    </p>
                  )}

                  {/* Address */}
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
                    className="w-full inputfield border border-black rounded placeholder-black capitalize"
                  />
                  {errors.address && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.address.message}
                    </p>
                  )}

                  {/* Message */}
                  <textarea
                    placeholder="Message.."
                    {...register("message")}
                    rows={4}
                    className="w-full inputfield border border-black rounded placeholder-black normal-case"
                  />

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="bg-primary hover:bg-sky-500 text-white py-2 px-6 rounded h-[45px] w-full sm:w-auto lg:w-2/4 buttontext"
                  >
                    SUBMIT
                  </button>

                  {/* Messages */}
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
      </div>
    </div>
  );
};

export default ContactForm;
