import React, { useState, useEffect } from "react";
import Loader from "../Common/LoaderAdmin";
import SearchBarBlog from "../../User/Blog/Common/SearchBarBlog";
import { ChevronDown, Trash2Icon, Eye, UserPen } from "lucide-react";
import { userRoles, updateRoles } from "../../../Urls";
import config from "../../../Config/config";
import { toast } from "react-toastify";
import AddUser from "../Common/Modals/AddAdmin";
const UserTable = () => {
  const GWP_Token = localStorage.getItem("GWP_Token");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [privilegeModalOpen, setPrivilegeModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedPrivilege, setSelectedPrivilege] = useState(""); // State for selected privilege
  const [roles, setRoles] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [disableUpdateButton, setDisableUpdateButton] = useState(true);
  const [isUserAddModalOpen, setIsUserAddModalOpen] = useState(false);
  const usersPerPage = 10;

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${config.baseUrl}/api/v1/admin`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GWP_Token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setUsers(json.data); // Set users directly from the API response
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setUsers([]);
      setLoading(false);
    }
  };

  const fetchRoles = async () => {
    try {
      const response = await fetch(`${config.baseUrl}${userRoles}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${GWP_Token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      if (json.success && json.permission && json.permission.length > 0) {
        const fetchedRoles = json.permission.map((item) => item.role);
        setRoles(fetchedRoles);
        setErrorMessage("");
      } else {
        setRoles([]);
        setErrorMessage("No roles available");
      }
    } catch (error) {
      console.error("Failed to fetch roles:", error);
      setErrorMessage("Failed to fetch roles");
    }
  };
  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, []);

  // Filter users based on search term
  const filteredUsers = users.filter(
    (user) =>
      user?.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user?.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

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
    setCurrentPage(1);
  };

  const openModal = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };
  const openAddUserModal = () => {
    setIsUserAddModalOpen(true);
  };
  const closeAddUserModal = () => {
    setIsUserAddModalOpen(false);
  };

  const openPrivilegeModal = (user) => {
    setSelectedUser(user);
    setPrivilegeModalOpen(true);
    setDisableUpdateButton(true); // Disable the button when modal opens
  };

  const closePrivilegeModal = () => {
    setPrivilegeModalOpen(false);
    setSelectedPrivilege("");
    setDisableUpdateButton(true); // Reset button state when modal closes
  };

  const handlePrivilegeChange = async () => {
    setDisableUpdateButton(true); // Disable the button at the start of the request
    try {
      const response = await fetch(
        `${config.baseUrl}${updateRoles}${selectedUser._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${GWP_Token}`,
          },
          body: JSON.stringify({ role: selectedPrivilege }),
        }
      );

      if (response.ok) {
        toast.success("Role updated successfully!");
        fetchUsers(); // Refresh the user list
        closePrivilegeModal(); // Close the modal
      } else {
        toast.error(`${error}`);
        setDisableUpdateButton(false); // Re-enable button if update fails
      }
    } catch (error) {
      toast.error("An error occurred while updating the role.");
      setDisableUpdateButton(false); // Re-enable button in case of an error
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6 content">
        <h2 className="subheading2 font-semibold text-gray-700">
          Users
        </h2>
        <div className="flex items-center gap-2">
          <SearchBarBlog
            placeholder="Search users..."
            onSearch={handleSearch}
          />

          <button
            onClick={openAddUserModal}
            className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
          >
            + Create User
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] content">
            <thead>
              <tr className="text-left text-gray-500 border-b content">
                <th className="pb-4 font-semibold">Username</th>
                <th className="pb-4 font-semibold">Full Name</th>
                <th className="pb-4 font-semibold">Email</th>
                <th className="pb-4 font-semibold">Date of Birth</th>
                <th className="pb-4 font-semibold">Role</th>
                <th className="pb-4 font-semibold">Change Role</th>
                <th className="pb-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((user) => (
                <tr
                  key={user._id}
                  className="border-b text-left border-gray-100 content"
                >
                  <td className="py-4 text-gray-600">{user.username}</td>
                  <td className="py-4 text-gray-600">{user.fullName}</td>
                  <td className="py-4 text-gray-600">{user.email}</td>
                  <td className="py-4 text-gray-600">
                    {formatDate(user.dateOfBirth)}
                  </td>
                  <td className="py-4 text-gray-600 capitalize">{user.role}</td>
                  <td className="py-4">
                    <button
                      onClick={() => openPrivilegeModal(user)}
                      className={`px-3 py-1 text-blue-500 rounded hover:bg-blue-600 hover:text-white transition-colors mr-2 ${
                        user.role === "superAdmin" ? "hidden" : ""
                      }`}
                      disabled={user.role === "superAdmin"} // This is redundant with the className approach
                    >
                      <UserPen className="w-5 h-5" />
                    </button>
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

      <div className="flex justify-between items-center mt-4 content font-semibold">
        <div className="text-gray-500">
          Showing {indexOfFirstUser + 1} to{" "}
          {Math.min(indexOfLastUser, filteredUsers.length)} of{" "}
          {filteredUsers.length} users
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

      {/* User Details Modal */}
      {isUserAddModalOpen && (
        <AddUser
          isOpen={isUserAddModalOpen}
          onClose={closeAddUserModal}
          onAddUser={() => {
            fetchUsers();
            closeAddUserModal();
          }}
        />
      )}

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto content">
            <h2 className="subheading2 font-semibold mb-4">User Details</h2>
            <div className="mb-4">
              <strong>Username</strong> {selectedUser.username}
            </div>
            <div className="mb-4">
              <strong>Full Name</strong> {selectedUser.fullName}
            </div>
            <div className="mb-4">
              <strong>Email</strong> {selectedUser.email}
            </div>
            <div className="mb-4">
              <strong>Contact Number</strong> {selectedUser.contactNumber}
            </div>
            <div className="mb-4">
              <strong>Gender</strong> {selectedUser.gender}
            </div>
            <div className="mb-4">
              <strong>Address</strong> {selectedUser.address}
            </div>
            <div className="mb-4">
              <strong>Date of Birth</strong>{" "}
              {formatDate(selectedUser.dateOfBirth)}
            </div>
            <div className="flex justify-end gap-2">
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

      {privilegeModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-semibold mb-4">Update Role</h2>
            <div className="mb-4">
              {errorMessage && <p className="text-red-500">{errorMessage}</p>}
              <label htmlFor="privilege" className="block mb-1 font-medium">
                Select Role:
              </label>
              <select
                id="privilege"
                value={selectedPrivilege}
                onChange={(e) => {
                  const value = e.target.value;
                  setSelectedPrivilege(value);
                  setDisableUpdateButton(!value); // Enable button if a valid role is selected
                }}
                className="border border-gray-300 rounded p-2 w-full"
                disabled={!roles.length}
              >
                <option value="" disabled>
                  Select Role
                </option>
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <button
              onClick={async () => {
                setDisableUpdateButton(true);
                try {
                  await handlePrivilegeChange();
                } catch (error) {
                  setDisableUpdateButton(false);
                }
              }}
              className={`px-4 py-2 rounded ${
                disableUpdateButton
                  ? "bg-gray-300 text-gray-500"
                  : "bg-primary text-white"
              }`}
              disabled={disableUpdateButton}
            >
              Update Role
            </button>
            <button
              onClick={closePrivilegeModal}
              className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400 ml-2"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserTable;
