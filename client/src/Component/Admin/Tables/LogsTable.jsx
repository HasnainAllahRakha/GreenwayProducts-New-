import React, { useState, useEffect } from "react";
import { Eye } from "lucide-react";
import config from "../../../Config/config";
import Loader from "../Common/LoaderAdmin";

const LogsTable = () => {
  const [logs, setLogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLogs, setTotalLogs] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // Add this if you need search functionality

  const LOGS_PER_PAGE = 10;
  const GWT_Token = localStorage.getItem("GWT_Token");
  const BaseURL = `${config.baseUrl}/api/v1/server-logger`;

  const fetchLogs = async (page) => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BaseURL}?page=${page}&limit=${LOGS_PER_PAGE}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GWT_Token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();

      // Make sure these properties exist in your API response
      setLogs(json.data || []);
      //   console.log(json);
      setTotalPages(json.pagination.totalPages || 1);
      setTotalLogs(json.pagination.total || 0);
    } catch (error) {
      console.error("Failed to fetch logs:", error);
      setLogs([]);
      setTotalPages(1);
      setTotalLogs(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(currentPage);
  }, [currentPage]); // Add searchTerm to dependencies if implementing search

  // Explicitly define event handlers
  const handlePreviousPage = (e) => {
    e.preventDefault(); // Prevent default button behavior
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = (e) => {
    e.preventDefault(); // Prevent default button behavior
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return ""; // Handle null/undefined dates
    return new Date(dateString).toLocaleString("en-US");
  };

  const openModal = (user) => {
    if (user) {
      // Add null check
      setSelectedUser(user);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setSelectedUser(null);
    setIsModalOpen(false);
  };

  // Calculate the range of items being shown
  const startIndex = (currentPage - 1) * LOGS_PER_PAGE + 1;
  const endIndex = Math.min(currentPage * LOGS_PER_PAGE, totalLogs);

  // Add error checking for table data
  const renderTableRow = (log) => {
    if (!log) return null;

    return (
      <tr key={log._id} className="border-b border-gray-100 content">
          <td className="py-4 text-gray-600 truncate ">
          {log.username || "-"}
        </td>
        <td className="py-4 text-gray-600 truncate ">
          {log.method || "-"}
        </td>
        <td className="py-4 text-gray-600 truncate ">
          {log.route
            ? log.route.length > 10
              ? `${log.route.slice(0, 10)}...`
              : log.route
            : "-"}
        </td>
        <td className="py-4 text-gray-600 truncate ">
          {log.user
            ? log.user.length > 10
              ? `${log.user.slice(0, 10)}...`
              : log.user
            : "-"}
        </td>
        <td className="py-4 text-gray-600 truncate ">
          {formatDate(log.timestamp)?.length > 10
            ? `${formatDate(log.timestamp).slice(0, 10)}...`
            : formatDate(log.timestamp) || "-"}
        </td>
        <td className="py-4 text-gray-600 truncate text-center">
          {log.ip || "-"}
        </td>
      
       
        <td className="py-4 text-gray-600 truncate text-center">
          {log.statusCode || "-"}
        </td>
        <td className="py-4 text-center">
          <button
            onClick={() => openModal(log)}
            className="px-3 py-1 text-orange-500 rounded hover:bg-orange-600 hover:text-white transition-colors mr-2"
          >
            <Eye className="w-5 h-5" />
          </button>
        </td>
      </tr>
    );
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm content">
      <div className="flex justify-between items-center mb-6">
        <h2 className="subheading2 font-semibold text-gray-700">
          Server Logs
        </h2>
        {/* Add search input if needed */}
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] content table-auto">
            <thead>
              <tr className="text-left text-gray-500 border-b content">
              <th className="pb-4 font-semibold">User Name</th>
                <th className="pb-4 font-semibold">Method</th>
                <th className="pb-4 font-semibold">Route</th>
                <th className="pb-4 font-semibold">User Agent</th>
                <th className="pb-4 font-semibold">Timestamp</th>
                <th className="pb-4 font-semibold text-center">IP Address</th>
               
              
                <th className="pb-4 font-semibold text-center">Status Code</th>
                <th className="pb-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody>{logs.map(renderTableRow)}</tbody>
          </table>
        </div>
      )}

      <div className="flex justify-between items-center mt-4 content font-semibold">
        <div className="text-gray-500">
          {loading ? (
            ""
          ) : (
            <>
              Showing {startIndex} to {endIndex} of {totalLogs} logs
            </>
          )}
        </div>
        <div className="flex gap-2">
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
              currentPage === 1 || loading
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
            onClick={handlePreviousPage}
            disabled={currentPage === 1 || loading}
            type="button" // Add explicit button type
          >
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
            {currentPage}
          </button>
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
              currentPage === totalPages || loading
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
            onClick={handleNextPage}
            disabled={currentPage === totalPages || loading}
            type="button" // Add explicit button type
          >
            →
          </button>
        </div>
      </div>

      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto content">
            <h2 className="subheading2  font-semibold mb-4">User Details</h2>
            <div className="mb-4">
              <strong>Method:</strong> {selectedUser.method || "-"}
            </div>
            <div className="mb-4">
              <strong>Route:</strong> {selectedUser.route || "-"}
            </div>
            <div className="mb-4">
              <strong>User Agent:</strong> {selectedUser.user || "-"}
            </div>
            <div className="mb-4">
              <strong>User Name:</strong> {selectedUser.username || "-"}
            </div>
            <div className="mb-4">
              <strong>Timestamp:</strong>{" "}
              {formatDate(selectedUser.timestamp) || "-"}
            </div>
            <div className="flex justify-end gap-2">
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              type="button" // Add explicit button type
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
export default LogsTable;
