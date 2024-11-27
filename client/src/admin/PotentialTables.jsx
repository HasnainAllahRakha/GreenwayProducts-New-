import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/LoaderAdmin";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import { toast } from "react-toastify";
import config from "../config/config";

const PotentialTables = () => {
  const token = localStorage.getItem("token");

  const [potentialCustomers, setPotentialCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); // Search by email
  const potentialCustomersPerPage = 10;

  // Fetch potentialCustomers from API
  const fetchPotentialCustomers = async () => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/potential-customer`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          // Token is invalid or expired, delete it from localStorage
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          console.error("Unauthorized! Token removed from localStorage.");
          // Optionally, you can redirect the user to the login page or show a message
          return;
        }

        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      console.log(json.data);
      setPotentialCustomers(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch potential customers:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPotentialCustomers();
  }, []);

  // Pagination calculations
  const indexOfLastCustomer = currentPage * potentialCustomersPerPage;
  const indexOfFirstCustomer = indexOfLastCustomer - potentialCustomersPerPage;

  // Search by email
  const filteredPotentialCustomers = potentialCustomers.filter((customer) =>
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentPotentialCustomers = filteredPotentialCustomers.slice(
    indexOfFirstCustomer,
    indexOfLastCustomer
  );
  const totalPages = Math.ceil(
    filteredPotentialCustomers.length / potentialCustomersPerPage
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to page 1 when searching
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  // console.log("Customers", potentialCustomers);
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Potential Customers
        </h2>
        <div className="flex items-center gap-2 mr-0">
          {/* Search by Email */}
          <SearchBarBlog
            placeholder="Search by email..."
            onSearch={handleSearch}
          />
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-center text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium text-left">Email</th>
                <th className="pb-4 font-medium">Engaged At</th>
                <th className="pb-4 font-medium">Visit Count</th>
                <th className="pb-4 font-medium">Source</th>
              </tr>
            </thead>
            <tbody>
              {currentPotentialCustomers.map((customer) => (
                <tr
                  key={customer._id}
                  className="border-b text-center border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600 text-left">
                    {customer.email}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(customer.createdAt)}
                  </td>
                  <td className="py-4 text-gray-600">{customer.visitCount}</td>
                  <td className="py-4 text-gray-600 capitalize">
                    {customer.source}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">
          Showing {indexOfFirstCustomer + 1} to{" "}
          {Math.min(indexOfLastCustomer, filteredPotentialCustomers.length)} of{" "}
          {filteredPotentialCustomers.length} potential customers
        </div>
        <div className="flex gap-2">
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
              currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
            {currentPage}
          </button>
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
              currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
};

export default PotentialTables;
