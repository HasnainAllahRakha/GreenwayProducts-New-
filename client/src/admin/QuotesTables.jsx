import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import { ChevronDown } from "lucide-react";

const QuotesTables = () => {
  const BaseURL = "http://localhost:5000";
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); // Search by email

  const [statusFilter, setStatusFilter] = useState("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  // Filter quotes based on status first
  const filteredQuotesStatus = quotes.filter((quote) => {
    if (statusFilter === "all") return true; // Show all if filter is 'all'
    return quote.status === statusFilter; // Otherwise, filter by status
  });

  // Then filter by email search term
  const filteredQuotes = filteredQuotesStatus.filter(
    (quote) => quote.email.toLowerCase().includes(searchTerm.toLowerCase()) // Filter by email
  );

  const quotesPerPage = 10;

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);

  const [productData, setProductData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  // Fetch Quotes from API
  const fetchQuotes = async () => {
    try {
      const response = await fetch(`${BaseURL}/api/v1/quotation`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setQuotes(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch quotes:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  // Pagination calculations
  const indexOfLastQuote = currentPage * quotesPerPage;
  const indexOfFirstQuote = indexOfLastQuote - quotesPerPage;

  const totalPages = Math.ceil(filteredQuotes.length / quotesPerPage);
  const currentQuotes = filteredQuotes.slice(
    indexOfFirstQuote,
    indexOfLastQuote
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

  // Open modal
  const openModal = async (quote) => {
    setSelectedQuote(quote);
    setIsModalOpen(true);
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/product/${quote.product}`
      );
      if (!response.ok) throw new Error("Failed to fetch product data");

      const data = await response.json();
      console.log("Fetched product data:", data); // Log product data to the console
      setProductData(data); // Assuming `data` has product details
    } catch (error) {
      console.error("Error fetching product data:", error);
      setError("Failed to get data: server/network error");
    } finally {
      setIsLoading(false);
    }
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedQuote(null);
    setProductData(null);
    setError(null);
  };

  const updateQuoteStatus = async (quoteId, status) => {
    console.log("Updating quotation status with:", {
      quoteId,
      status, // Now sending status as a string, e.g., "Pending" or "Completed"
    });

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/quotation/${quoteId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status, // Send status directly as string
          }),
        }
      );

      console.log("Request body:", JSON.stringify({ status }));

      if (!response.ok) {
        throw new Error("Failed to update quotation status");
      }

      const data = await response.json();
      console.log("Response data:", data);

      // Call the callback to update the UI
      fetchQuotes();
    } catch (error) {
      console.error("Error updating quotation status:", error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Quotes
        </h2>
        <div className="flex items-center gap-2">
          {/* Search by Email */}
          <SearchBarBlog
            placeholder="Search by email..."
            onSearch={handleSearch}
          />
          {/* <button className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors">
            + Create Quote
          </button> */}
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">FullName</th>
                <th className="pb-4 font-medium">PhoneNumber</th>
                <th className="pb-4 font-medium">Email</th>
                <th className="pb-4 font-medium">Message</th>
                <th className="pb-4 font-medium">SentAt</th>
                <th className="pb-4 font-medium">
                  <div className="flex items-center space-x-2">
                    Status
                    <div className="relative inline-block px-1">
                      <button
                        onClick={() =>
                          setShowStatusDropdown(!showStatusDropdown)
                        }
                        className="flex items-center space-x-2 px-2 py-1 bg-white border rounded-md shadow-sm hover:bg-gray-50"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>

                      {showStatusDropdown && (
                        <div className="absolute z-10 mt-2 w-48 bg-white border rounded-md shadow-lg">
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter("all");
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Show All
                          </div>

                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter("completed");
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Completed
                          </div>
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter("pending");
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Pending
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {currentQuotes.map((quote) => (
                <tr
                  key={quote.id}
                  className="border-b border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600">
                    {quote.fullName || "null"}
                  </td>
                  <td className="py-4 text-gray-600">
                    {quote.phoneNumber || "null"}
                  </td>
                  <td className="py-4 text-gray-600 w-16 px-2">
                    {quote.email || "null"}
                  </td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
                    {quote.message || "null"}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(quote.createdAt) || "null"}
                  </td>
                  <td className="py-4 flex items-center">
                    <div
                      className={`w-2.5 h-2.5 rounded-full mr-2 ${
                        quote.status === "completed"
                          ? "bg-green-500"
                          : quote.status === "pending"
                          ? "bg-yellow-500"
                          : "bg-gray-300"
                      }`}
                    ></div>
                    <select
                      value={quote.status}
                      onChange={(e) => {
                        const newStatus = e.target.value;
                        updateQuoteStatus(quote._id, newStatus);
                      }}
                      className="bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value={quote.status || "null"} disabled>
                        {quote.status || "null"}
                      </option>
                      {quote.status === "completed" ? (
                        <option value="pending" className="font-bold">
                          pending
                        </option>
                      ) : (
                        <option value="completed" className="font-bold">
                          completed
                        </option>
                      )}
                    </select>
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => openModal(quote)}
                      className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
                    >
                      View
                    </button>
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
          Showing {indexOfFirstQuote + 1} to{" "}
          {Math.min(indexOfLastQuote, filteredQuotes.length)} of{" "}
          {filteredQuotes.length} quotes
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

      {/* Modal for Viewing Quote Details */}
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
            <h2 className="text-xl font-semibold mb-4">Message Details</h2>

            {isLoading ? (
              <Loader />
            ) : error ? (
              <p className="text-red-500">{error}</p>
            ) : (
              <>
                <div className="mb-4">
                  <strong>Full Name:</strong> {selectedQuote.fullName}
                </div>
                <div className="mb-4">
                  <strong>Phone Number:</strong> {selectedQuote.phoneNumber}
                </div>
                <div className="mb-4">
                  <strong>Email:</strong> {selectedQuote.email}
                </div>
                <div className="mb-4">
                  <strong>Message:</strong>
                  <p className="whitespace-normal break-words">
                    {selectedQuote.message}
                  </p>
                </div>
                <div className="mb-4">
                  <strong>Requested Product</strong>
                  <div>Name: {productData?.data?.name || "N/A"}</div>
                  <div>Code: {productData?.data?.productCode || "N/A"}</div>
                  <div className="flex items-center">
                    <span>Status: </span>
                    <div
                      className={`w-2.5 h-2.5 rounded-full ml-2 mr-1 ${
                        productData?.data?.isActive
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    ></div>
                    <span>
                      {productData?.data?.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <div>
                    Category: {productData?.data?.category?.name || "N/A"}
                  </div>
                </div>
              </>
            )}
            <div className="flex justify-end">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuotesTables;
