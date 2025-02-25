import React, { useState, useEffect } from "react";
import { Eye, Trash2Icon, Search, EyeIcon, Pen, Flag } from "lucide-react";
import AddPrivilegeModal from "../../Component/Admin/Common/Modals/AddPrivilageModal";
import UpdatePrivilegeModal from "../../Component/Admin/Common/Modals/UpdatePrivilegeModal";
import config from "../../Config/config";
import { set } from "react-hook-form";
import { toast } from "react-toastify";
import Loader from "../../Component/Admin/Common/LoaderAdmin";

const PrivilegeManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPrivilege, setSelectedPrivilege] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [privileges, setPrivileges] = useState([]);
  const [isUpdatePrivilegeModalOpen, setIsUpdatePrivilegeModalOpen] =
    useState(false);
  const [selectedUpdatePrivilege, setSelectedUpdatePrivilege] = useState(null);

  const fetchPrivileges = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${config.baseUrl}/api/v1/permission/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();

      if (data.success) {
        setPrivileges(data.permission);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching privileges:", error);
      setLoading(false);
    }
  };

  const onAddPrivilage = () => {
    fetchPrivileges();
  };

  useEffect(() => {
    fetchPrivileges();
  }, []);

  const itemsPerPage = 10;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  const filteredPrivileges = privileges.filter((privilege) =>
    privilege.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentPrivileges = filteredPrivileges.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredPrivileges.length / itemsPerPage);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleOpenUpdateModal = (privilege) => {
    setSelectedUpdatePrivilege(privilege);
    setIsUpdatePrivilegeModalOpen(true);
  };

  const onUpdatePrivilege = () => {
    setIsUpdatePrivilegeModalOpen(false);
    setSelectedUpdatePrivilege(null);
    fetchPrivileges(); // Refresh the list after update
  };

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const openModal = (privilege) => {
    setSelectedPrivilege(privilege);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPrivilege(null);
  };
  const handleDelete = async (privilegeId) => {
    // console.log("Deleting with id of ", privilegeId);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `${config.baseUrl}/api/v1/permission/${privilegeId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const data = await response.json();
      // console.log(data);
      if (data.success) {
        toast.success(data.message);
        fetchPrivileges();
      }
      setLoading(false);
    } catch (error) {
      toast.error(data.message);
      console.error("Error deleting privileges:", error);
      setLoading(false);
    }
  };
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6 content">
        <h2 className="subheading2 font-semibold text-gray-700">
          Role Privileges
        </h2>
        <div className="flex items-center gap-2">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by role"
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
          >
            + Add Role
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full content table-auto">
            <thead>
              <tr className="text-center text-gray-500 border-b content ">
                <th className="pb-4 font-semibold text-left">Role</th>
                <th className="pb-4 font-semibold">Blog</th>
                <th className="pb-4 font-semibold">Quotes</th>
                <th className="pb-4 font-semibold">Category</th>
                <th className="pb-4 font-semibold">Sub-Category</th>
                <th className="pb-4 font-semibold">Products</th>
                <th className="pb-4 font-semibold">Event</th>
                <th className="pb-4 font-semibold ">Status</th>
              </tr>
            </thead>
            <tbody>
              {currentPrivileges.map((privilege) => (
                <tr
                  key={privilege._id}
                  className="border-b text-center border-gray-100 content"
                >
                  <td className="py-4 text-gray-600 text-left">
                    {privilege.role}
                  </td>
                  {[
                    { name: "blog", key: "blog" },
                    { name: "Quotes", key: "quotations" },
                    { name: "Category", key: "category" },
                    { name: "Sub-Category", key: "subCategory" },
                    { name: "Products", key: "product" },
                    { name: "Event", key: "event" },
                  ].map((entity) => (
                    <td key={entity.name} className="py-4">
                      {Object.keys(privilege.permissions[entity.key] || {})
                        .filter(
                          (perm) => privilege.permissions[entity.key][perm]
                        )
                        .map((perm) => (
                          <span
                            key={perm}
                            className={`px-2 py-1 text-xs rounded-full ${
                              perm === "create"
                                ? "bg-orange-50 text-orange-500"
                                : perm === "update"
                                ? "bg-green-50 text-green-500"
                                : "bg-blue-50 text-blue-500"
                            }`}
                          >
                            {perm.charAt(0).toUpperCase()}
                          </span>
                        ))}
                    </td>
                  ))}
                  <td className="py-4">
                    <div
                      className={`flex items-center justify-center ${
                        privilege.role === "superAdmin" ||
                        privilege.role === "Member"
                          ? "hidden"
                          : ""
                      }`}
                    >
                      {" "}
                      {/* Hide buttons for superAdmin and Member */}
                      <button
                        onClick={() => handleOpenUpdateModal(privilege)}
                        className="px-3 py-1 text-primary hover:bg-primary hover:text-white rounded transition-colors"
                      >
                        <Pen className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(privilege._id)}
                        className="px-3 py-1 text-red-500 rounded hover:bg-red-600 hover:text-white transition-colors mr-2"
                      >
                        <Trash2Icon className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-between items-center mt-4 content font-semibold">
        <div className="text-gray-500">
          Showing {indexOfFirstItem + 1} to{" "}
          {Math.min(indexOfLastItem, filteredPrivileges.length)} of{" "}
          {filteredPrivileges.length} roles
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

      <AddPrivilegeModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onAddPrivilage={onAddPrivilage}
        fetchPrivileges={fetchPrivileges}
        onSubmit={(data) => {
          setPrivileges((prev) => [
            ...prev,
            { _id: Date.now(), ...data, permissions: {} },
          ]);
          closeModal();
        }}
      />
      <UpdatePrivilegeModal
        isOpen={isUpdatePrivilegeModalOpen}
        onClose={() => {
          setIsUpdatePrivilegeModalOpen(false);
          setSelectedUpdatePrivilege(null);
        }}
        onUpdate={onUpdatePrivilege}
        fetchPrivileges={fetchPrivileges}
        privilegeData={selectedUpdatePrivilege}
      />
    </div>
  );
};

export default PrivilegeManagement;
