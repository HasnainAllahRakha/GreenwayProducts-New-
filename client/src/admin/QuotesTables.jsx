import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Loader from "../components/ReuseableComponents/LoaderAdmin";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import { fetchUserPermissions } from "../redux/reducers/userRoleSlice";
import config from "../config/config";
import {
  ChevronDown,
  ChevronLeft,
  Trash2Icon,
  Eye,
  CornerLeftDown,
} from "lucide-react";

const QuotesTables = () => {
  const dispatch = useDispatch();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); // Search by email

  const [statusFilter, setStatusFilter] = useState("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const token = localStorage.getItem("token");
  const { permissions } = useSelector((state) => state.userPermissions);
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
      const response = await fetch(`${config.baseUrl}/api/v1/quotation`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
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
  // console.log("Quotes", permissions);
  useEffect(() => {
    fetchQuotes();
    dispatch(fetchUserPermissions());
    // console.log(permissions.permissions.quotations.update);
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

    // console.log("Hey, your product is", quote.product);
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/product/${quote.product}`
      );

      if (!response.ok) throw new Error("Failed to fetch product data");

      const data = await response.json();
      // console.log("Fetched product data:", data);

      if (data.success === false && data.message === "Product not found") {
        setError("Product not found");
      } else {
        setProductData(data); // Assuming `data` contains valid product details
      }
    } catch (error) {
      console.error("Error fetching product data:", error);
      if (!error.message.includes("Product not found")) {
        setError("Product not found");
      }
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
  const handleDeleteQuote = async (quoteId) => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/quotation/${quoteId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Pass Bearer token
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (result.status) {
        toast.success(result.message); // Success notification
        fetchQuotes(); // Refresh the quotes list
      } else {
        toast.error("Failed to delete the quotation.");
      }
    } catch (error) {
      console.error("Error deleting quote:", error);
      toast.error("Failed to delete the quotation.");
    }
  };
  const updateQuoteStatus = async (quoteId, status) => {
    // console.log("Updating quotation status with:", {
    // 	quoteId,
    // 	status, // Now sending status as a string, e.g., "Pending" or "Completed"
    // });

    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/quotation/${quoteId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status, // Send status directly as string
          }),
        }
      );

      // console.log("Request body:", JSON.stringify({ status }));

      if (!response.ok) {
        throw new Error("Failed to update quotation status");
      }

      const data = await response.json();
      // console.log("Response data:", data);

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
              <tr className="text-center text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">FullName</th>
                <th className="pb-4 font-medium">PhoneNumber</th>
                <th className="pb-4 font-medium">Email</th>
                <th className="pb-4 font-medium">SentAt</th>

                <th className="pb-4 font-medium">
                  <div className="flex items-center justify-center space-x-2">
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
                        <div
                          className="fixed z-50 bg-white border rounded-md shadow-lg"
                          style={{
                            top: "auto",
                            left: "auto",
                            transform: "translateY(8px)",
                            minWidth: "112px", // w-28 equivalent
                          }}
                        >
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

                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentQuotes.map((quote) => (
                <tr
                  key={quote.id}
                  className="border-b text-center border-gray-100 text-[12px]"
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
                  <td className="py-4 text-gray-600">
                    {formatDate(quote.createdAt) || "null"}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center">
                        <div
                          className={`w-2.5 h-2.5 rounded-full mr-2 ${
                            quote.status === "completed"
                              ? "bg-green-500"
                              : quote.status === "pending"
                              ? "bg-yellow-500"
                              : "bg-gray-300"
                          } ${
                            !permissions.permissions.quotations?.update
                              ? "mr-0"
                              : "mr-2"
                          }`}
                        ></div>
                        {permissions.permissions.quotations?.update && (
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
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="py-4">
                    <button
                      onClick={() => openModal(quote)}
                      className="px-3 py-1 text-orange-500 rounded hover:bg-orange-600 hover:text-white transition-colors mr-2" // Add a right margin here
                    >
                      <Eye className="w-5 h-5" />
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
