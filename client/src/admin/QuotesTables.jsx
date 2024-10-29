import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import { ChevronDown } from "lucide-react";
import { toast } from "react-toastify"; // For notifications

const QuotesTables = () => {
	const BaseURL = "http://localhost:5000";
	const [quotes, setQuotes] = useState([]);
	const [loading, setLoading] = useState(true);
	const [currentPage, setCurrentPage] = useState(1);
	const [searchTerm, setSearchTerm] = useState(""); // Search by email
	const [statusFilter, setStatusFilter] = useState("all");
	const [showStatusDropdown, setShowStatusDropdown] = useState(false);

	// Bearer token (for demonstration; fetch it from context or auth storage)
	const token = localStorage.getItem("token"); // Replace with actual token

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
					Authorization: `Bearer ${token}`, // Add token in headers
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

	// Handle Delete Quotation
	const handleDeleteQuote = async (quoteId) => {
		try {
			const response = await fetch(`${BaseURL}/api/v1/quotation/${quoteId}`, {
				method: "DELETE",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`, // Pass Bearer token
				},
			});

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
		try {
			const response = await fetch(
				`http://localhost:5000/api/v1/quotation/${quoteId}`,
				{
					method: "PATCH",
					headers: {
						"Content-Type": "application/json",
						Authorization: `Bearer ${token}`, // Pass Bearer token
					},
					body: JSON.stringify({
						status,
					}),
				}
			);

			if (!response.ok) {
				throw new Error("Failed to update quotation status");
			}

			fetchQuotes(); // Update the UI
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
					<SearchBarBlog
						placeholder="Search by email..."
						onSearch={handleSearch}
					/>
				</div>
			</div>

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
								<th className="pb-4 font-medium">Status</th>
								<th className="pb-4 font-medium">Actions</th>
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
									<td className="py-4 text-gray-600">
										{quote.email || "null"}
									</td>
									<td className="py-4 text-gray-600">
										{quote.message || "null"}
									</td>
									<td className="py-4 text-gray-600">
										{formatDate(quote.createdAt)}
									</td>
									<td className="py-4">
										<select
											value={quote.status}
											onChange={(e) =>
												updateQuoteStatus(quote._id, e.target.value)
											}
											className="bg-white border border-gray-300 rounded p-1"
										>
											<option value="pending">Pending</option>
											<option value="completed">Completed</option>
										</select>
									</td>
									<td className="py-4 flex space-x-2">
										<button
											onClick={() => openModal(quote)}
											className="px-3 py-1 bg-orange-400 text-white rounded-md text-[12px] sm:text-[12px]"
										>
											View
										</button>
										<button
											onClick={() => handleDeleteQuote(quote._id)}
											className="px-3 py-1 bg-red-500 text-white rounded-md text-[12px] sm:text-[12px]"
										>
											Delete
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>

					<div className="flex justify-between items-center mt-4">
						<button
							onClick={handlePreviousPage}
							disabled={currentPage === 1}
							className="text-gray-500 hover:text-gray-700"
						>
							Previous
						</button>
						<span className="text-sm text-gray-600">
							Page {currentPage} of {totalPages}
						</span>
						<button
							onClick={handleNextPage}
							disabled={currentPage === totalPages}
							className="text-gray-500 hover:text-gray-700"
						>
							Next
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default QuotesTables;
