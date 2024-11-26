import React, { useEffect, useState } from "react";

import config from "../config/config";
import Loader from "../components/ReuseableComponents/LoaderAdmin"; // Assuming you have a Loader component
import { Eye } from "lucide-react";

const LogTable = () => {
  const [logs, setLogs] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const LOGS_PER_PAGE = 10;
  const token = localStorage.getItem("token");
  const BaseURL = `${config.baseUrl}/api/v1/server-logger/`;

  // Debounced search function
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setCurrentPage(1);
      fetchLogs(1, searchTerm);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const fetchLogs = async (page, search = "") => {
    try {
      setLoading(true);
      const response = await fetch(
        `${BaseURL}?page=${page}&limit=${LOGS_PER_PAGE}&search=${search}`,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setLogs(json.data.logs);
      setTotalPages(json.data.totalPages);
    } catch (error) {
      console.error("Failed to fetch logs:", error);
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs(currentPage, searchTerm);
  }, [currentPage]);

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("en-US");
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Server Logs
        </h2>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Method</th>
                <th className="pb-4 font-medium">Route</th>
                <th className="pb-4 font-medium">User Agent</th>
                <th className="pb-4 font-medium">IP Address</th>
                <th className="pb-4 font-medium">UserName</th>
                <th className="pb-4 font-medium">Timestamp</th>
                <th className="pb-4 font-medium">Status Code</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentLogs.map((log) => (
                <tr
                  key={log._id}
                  className="border-b border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600 truncate border-r">
                    {log.method}
                  </td>
                  <td className="py-4 text-gray-600 truncate border-r">
                    {log.route.length > 10
                      ? `${log.route.slice(0, 10)}...`
                      : log.route}
                  </td>
                  <td className="py-4 text-gray-600 truncate border-r">
                    {log.user.length > 10
                      ? `${log.user.slice(0, 10)}...`
                      : log.user}
                  </td>
                  <td className="py-4 text-gray-600 truncate border-r">
                    {log.ip}
                  </td>
                  <td className="py-4 text-gray-600 truncate border-r">
                    {log.username}
                  </td>
                  <td className="py-4 text-gray-600 truncate border-r">
                    {formatDate(log.timestamp).length > 10
                      ? `${formatDate(log.timestamp).slice(0, 10)}...`
                      : formatDate(log.timestamp)}
                  </td>
                  <td className="py-4 text-gray-600 truncate border-r">
                    {log.statusCode}
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => openModal(log)}
                      className="px-3 py-1 text-orange-500 rounded hover:bg-orange-600 hover:text-white transition-colors mr-2"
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

      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">
          Showing {indexOfFirstLog + 1} to{" "}
          {Math.min(indexOfLastLog, filteredLogs.length)} of{" "}
          {filteredLogs.length} logs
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
          >
            ←
          </button>
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
              currentPage === totalPages || loading
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
            onClick={handleNextPage}
            disabled={currentPage === totalPages || loading}
          >
            →
          </button>
        </div>
      </div>

      {isModalOpen && selectedUser && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
            <h2 className="text-xl font-semibold mb-4">User Details</h2>
            <div className="mb-4">
              <strong>Method:</strong> {selectedUser.method}
            </div>
            <div className="mb-4">
              <strong>Route:</strong> {selectedUser.route}
            </div>
            <div className="mb-4">
              <strong>User Agent:</strong> {selectedUser.user}
            </div>
            <div className="mb-4">
              <strong>Username:</strong> {selectedUser.username}
            </div>
            <div className="mb-4">
              <strong>Timestamp:</strong> {formatDate(selectedUser.timestamp)}
            </div>
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default LogTable;
