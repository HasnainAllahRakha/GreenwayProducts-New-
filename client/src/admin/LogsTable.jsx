import React, { useEffect, useState } from "react";

import config from "../config/config";
import Loader from "../components/ReuseableComponents/LoaderAdmin"; // Assuming you have a Loader component
import { Eye } from "lucide-react";

const LogTable = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [logsPerPage] = useState(10); // Number of logs per page
  const [searchTerm, setSearchTerm] = useState("");
  const token = localStorage.getItem("token");

  const BaseURL = `${config.baseUrl}/api/v1/server-logger/`;

  const fetchLogs = async () => {
    try {
      const response = await fetch(BaseURL, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Pass Bearer token
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json = await response.json();
      setLogs(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch logs:", error);
      setLogs([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  // Sort logs by timestamp in descending order
  const sortedLogs = [...logs].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  const filteredLogs = sortedLogs.filter((log) =>
    log.user.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastLog = currentPage * logsPerPage;
  const indexOfFirstLog = indexOfLastLog - logsPerPage;
  const currentLogs = filteredLogs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(filteredLogs.length / logsPerPage);

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to first page on search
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

      {/* Loading Spinner */}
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
                      onClick={() => openModal(user)}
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

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">
          Showing {indexOfFirstLog + 1} to{" "}
          {Math.min(indexOfLastLog, filteredLogs.length)} of{" "}
          {filteredLogs.length} logs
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

export default LogTable;
