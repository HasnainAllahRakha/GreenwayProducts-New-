import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";

const QuotesTables = () => {
  const BaseURL = "http://localhost:5000";
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); // Search by email
  const quotesPerPage = 10;

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);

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

  // Search by email
  const filteredQuotes = quotes.filter((quote) =>
    quote.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentQuotes = filteredQuotes.slice(indexOfFirstQuote, indexOfLastQuote);
  const totalPages = Math.ceil(filteredQuotes.length / quotesPerPage);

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
  const openModal = (quote) => {
    setSelectedQuote(quote);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedQuote(null);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">Quotes</h2>
        <div className="flex items-center gap-2">
          {/* Search by Email */}
          <SearchBarBlog placeholder="Search by email..." onSearch={handleSearch} />
          <button className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors">
            + Create Quote
          </button>
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm sm:text-base">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Product</th>
                <th className="pb-4 font-medium">FullName</th>
                <th className="pb-4 font-medium">PhoneNumber</th>
                <th className="pb-4 font-medium">Email</th>
                <th className="pb-4 font-medium">Status</th>
                <th className="pb-4 font-medium">Message</th>
                <th className="pb-4 font-medium">SentAt</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentQuotes.map((quote) => (
                <tr key={quote.id} className="border-b border-gray-100 text-[12px]">
                  <td className="py-4 text-gray-600 font-semibold">{quote.product}</td>
                  <td className="py-4 text-gray-600">{quote.fullName}</td>
                  <td className="py-4 text-gray-600">{quote.phoneNumber}</td>
                  <td className="py-4 text-gray-600 w-16 px-2">{quote.email}</td>
                  <td className="py-4 text-gray-600 w-16 px-2">{quote.status}</td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">{quote.message}</td>
                  <td className="py-4 text-gray-600">{quote.createdAt}</td>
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
          Showing {indexOfFirstQuote + 1} to {Math.min(indexOfLastQuote, filteredQuotes.length)} of {filteredQuotes.length} quotes
        </div>
        <div className="flex gap-2">
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
            {currentPage}
          </button>
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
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
      <div className="mb-4">
        <strong>Product:</strong> {selectedQuote.product}
      </div>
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
        <p className="whitespace-normal break-words">{selectedQuote.message}</p>
      </div>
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
