import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { X } from "lucide-react"; // Using lucide-react for the close icon
import Loader from "../Common/LoaderAdmin";
import SearchBarBlog from "../../User/Blog/Common/SearchBarBlog";
import AddExhibition from "../Common/Modals/AddExhibition";
import { ChevronDown, Trash2Icon, EyeIcon, Pen } from "lucide-react";
import noimage from "/Common/noimage.png";
// import UpdateexhibitionModal from "../Common/Modals/UpdateexhibitionModal";
import { fetchUserPermissions } from "../../../Redux/reducers/userRoleSlice";
import config from "../../../Config/config";
import { toast } from "react-toastify";
import Exhibition from "../../../Pages/Admin/Exhibition";
import UpdateEventForm from "../Common/Modals/UpdateEventForm";

// ImageModal Component
const ImageModal = ({ imageUrl, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative max-w-4xl max-h-[90vh] mx-4">
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
        >
          <X size={20} />
        </button>
        <img
          src={imageUrl}
          alt="Enlarged view"
          className="max-w-full max-h-[85vh] object-contain rounded-lg"
        />
      </div>
    </div>
  );
};

const ExhibitionTables = () => {
  const [exhibitions, setexhibitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState(null); // New state for modal
  const [isexhibitionAddModalOpen, setIsexhibitionAddModalOpen] =
    useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [statusFilter2, setStatusFilter2] = useState("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [showStatusDropdown2, setShowStatusDropdown2] = useState(false);
  const [selectedexhibition, setSelectedexhibition] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const token = localStorage.getItem("token");
  const [isUpdateexhibitionModalOpen, setIsUpdateexhibitionModalOpen] =
    useState(false);
  const { permissions } = useSelector((state) => state.userPermissions);
  const url = import.meta.env.VITE_GREENWAY_URL;
  // console.log("Env url is", url);
  // console.log("Url is :", config.baseUrl);
  const exhibitionsPerPage = 10;

  const fetchexhibitions = async () => {
    try {
      const response = await fetch(`${config.baseUrl}/api/v1/event/get-all`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      console.log(json, "Inside Reposne");
      setexhibitions(json.events);
      console.log("Fetched exhibitions:", json.events);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch exhibition:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    // console.log("Fetching exhibitions...");
    fetchUserPermissions();
    fetchexhibitions();
  }, []);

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

  // Function to handle image click
  const handleImageClick = (imageUrl) => {
    setSelectedImage(`${config.baseUrl}${imageUrl}`);
  };
  // console.log("Log", permissions.permissions.exhibition.statusChange);

  const openAddexhibitionModal = () => {
    setIsexhibitionAddModalOpen(true);
  };
  const closeAddexhibitionModal = () => {
    setIsexhibitionAddModalOpen(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  //For updating exhibition status
  const updateexhibitionstatus = async (exhibitionId, isActive) => {
    // Convert boolean to string to match Postman format
    const isActiveString = String(isActive);

    // console.log("Updating exhibition status with:", {
    // 	exhibitionId,
    // 	isActive: isActiveString, // Now sending "true" or "false" as string
    // });

    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/event/status-change/${exhibitionId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            isActive: isActiveString, // Send as string instead of boolean
          }),
        }
      );

      // console.log(
      // 	"Request body:",
      // 	JSON.stringify({ isActive: isActiveString })
      // );

      if (!response.ok) {
        throw new Error("Failed to update exhibition status");
      }

      const data = await response.json();
      // console.log("Response data:", data);

      // Call the callback to update the UI
      fetchexhibitions();
    } catch (error) {
      console.error("Error updating exhibition status:", error);
    }
  };

  const filteredexhibitions = exhibitions
    .filter((exhibition) => {
      // Check status filter
      const matchesStatus =
        statusFilter === "all" || exhibition.status == statusFilter;

      // Check active filter
      const matchesActive =
        statusFilter2 === "all" || exhibition.isActive == statusFilter2;

      // Return true if both conditions are satisfied
      return matchesStatus && matchesActive;
    })
    .filter((exhibition) =>
      // Finally, filter by name search term
      exhibition.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const indexOfLastexhibition = currentPage * exhibitionsPerPage;
  const indexOfFirstexhibition = indexOfLastexhibition - exhibitionsPerPage;

  const totalPages = Math.ceil(filteredexhibitions.length / exhibitionsPerPage);
  const currentexhibitions = filteredexhibitions.slice(
    indexOfFirstexhibition,
    indexOfLastexhibition
  );

  const openModal = (exhibition) => {
    // console.log(exhibition.content);
    setSelectedexhibition(exhibition);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedexhibition(null);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNext = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex + 1) % selectedexhibition.image.length
    );
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + selectedexhibition.image.length) %
        selectedexhibition.image.length
    );
  };

  const openUpdateModal = (exhibition) => {
    setSelectedexhibition(exhibition); // Set the selected exhibition data
    // console.log(exhibition.content);
    setIsUpdateexhibitionModalOpen(true); // Open the update modal
  };
  const closeUpdateModal = () => {
    setIsUpdateexhibitionModalOpen(false);
    setSelectedexhibition(null); // Clear selected exhibition data
  };
  const handleDeleteexhibition = async (exhibitionId) => {
    try {
      console.log("I am in delete function");
      const response = await fetch(
        `${config.baseUrl}/api/v1/event/${exhibitionId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Pass Bearer token
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      // If successful, remove the category from the state
      setexhibitions((prevexhibition) =>
        prevexhibition.filter((exhibition) => exhibition._id !== exhibitionId)
      );

      // Show success message
      toast.success("exhibition deleted successfully");
      fetchexhibitions();
    } catch (error) {
      // Handle error when category is in use
      toast.error(error.message || "Failed to delete category");
    }
  };

  const updateExhibitionStatus = async (blogId, isActive) => {
		// Convert boolean to string to match Postman format
		const isActiveString = String(isActive);

		// console.log("Updating blog status with:", {
		// 	blogId,
		// 	isActive: isActiveString, // Now sending "true" or "false" as string
		// });

		try {
			const response = await fetch(`${config.baseUrl}/api/v1/blog/${blogId}`, {
				method: "PATCH",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${token}`,
				},
				body: JSON.stringify({
					isActive: isActiveString, // Send as string instead of boolean
				}),
			});

			// console.log(
			// 	"Request body:",
			// 	JSON.stringify({ isActive: isActiveString })
			// );

			if (!response.ok) {
				throw new Error("Failed to update blog status");
			}

			const data = await response.json();
			// console.log("Response data:", data);

			// Call the callback to update the UI
			fetchBlog();
		} catch (error) {
			console.error("Error updating blog status:", error);
		}
	};

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Exhibitions
        </h2>

        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center space-x-2">
            Status
            <div className="relative inline-block px-1">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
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
                      setStatusFilter("current");
                      setShowStatusDropdown(false);
                      setCurrentPage(1);
                    }}
                  >
                    Current
                  </div>
                  <div
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setStatusFilter("upcoming");
                      setShowStatusDropdown(false);
                      setCurrentPage(1);
                    }}
                  >
                    Upcoming
                  </div>
                  <div
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setStatusFilter("past");
                      setShowStatusDropdown(false);
                      setCurrentPage(1);
                    }}
                  >
                    Past
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="bg-orange-50 p-2 rounded-lg border-2 border-orange-200">
            <p>{statusFilter}</p>
          </div>

          <SearchBarBlog
            placeholder="Search by title..."
            onSearch={handleSearch}
          />
          {permissions.permissions?.event?.create && (
            <button
              onClick={openAddexhibitionModal}
              className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
            >
              + Create Exhibition
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-center text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Image</th>
                <th className="pb-4 font-medium">Title</th>
                <th className="pb-4 font-medium">Link</th>
                <th className="pb-4 font-medium">Location</th>
                <th className="pb-4 font-medium">Time</th>
                <th className="pb-4 font-medium">Date</th>

                <th className="pb-4 font-medium">
                  <div className="flex items-center justify-center space-x-2">
                    Status
                    <div className="relative inline-block px-1">
                      <button
                        onClick={() =>
                          setShowStatusDropdown2(!showStatusDropdown2)
                        }
                        className="flex items-center space-x-2 px-2 py-1 bg-white border rounded-md shadow-sm hover:bg-gray-50"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      {showStatusDropdown2 && (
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
                              setStatusFilter2("all");
                              setShowStatusDropdown2(false);
                              setCurrentPage(1);
                            }}
                          >
                            Show All
                          </div>
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter2(true);
                              setShowStatusDropdown2(false);
                              setCurrentPage(1);
                            }}
                          >
                            Active
                          </div>
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter2(false);
                              setShowStatusDropdown2(false);
                              setCurrentPage(1);
                            }}
                          >
                            Inactive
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
              {currentexhibitions.map((exhibition) => (
                <tr
                  key={exhibition.id}
                  className="border-b text-center border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600 w-16 px-2">
                    <img
                      src={
                        exhibition?.bannerImage
                          ? `${exhibition.bannerImage}`
                          : noimage
                      }
                      alt={exhibition.title || "No image"}
                      className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      // onClick={() => handleImageClick(exhibition?.image)}
                      onError={(e) => {
                        e.target.src = noimage;
                      }}
                    />
                  </td>
                  <td className="py-4 text-gray-600 font-semibold">
                    {exhibition.title}
                  </td>
                  <td className="py-4 px-2 text-gray-600 max-w-px truncate overflow-hidden whitespace-nowrap">
                    {exhibition.link}
                  </td>
                  <td className="py-4 text-gray-600"> {exhibition.location}</td>
                  <td className="py-4 text-gray-600"> {exhibition.time}</td>
                  <td className="py-4 text-gray-600">
                    {`${formatDate(
                      exhibition.schedule.fromDate
                    )} - ${formatDate(exhibition.schedule.toDate)}`}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${
                            exhibition.isActive ? "bg-green-500" : "bg-red-500"
                          } ${
                            !permissions.permissions.event?.statusChange
                              ? "mr-0"
                              : "mr-2"
                          }`}
                        ></div>
                        {permissions.permissions.event?.statusChange && (
                          <select
                            value={exhibition.isActive ? "Active" : "Inactive"}
                            onChange={(e) => {
                              const newStatus = e.target.value;
                              // console.log("Selected status:", newStatus);
                              updateexhibitionstatus(
                                exhibition._id,
                                newStatus === "Active"
                              );
                            }}
                            className="bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option
                              value={
                                exhibition.isActive ? "Active" : "Inactive"
                              }
                              disabled
                            >
                              {exhibition.isActive ? "Active" : "Inactive"}
                            </option>
                            {exhibition.isActive ? (
                              <option value="Inactive" className="font-bold">
                                Inactive
                              </option>
                            ) : (
                              <option value="Active" className="font-bold">
                                Active
                              </option>
                            )}
                          </select>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="py-4">
                    <button
                      onClick={() => openModal(exhibition)}
                      className="px-3 py-1 text-orange-500 rounded hover:bg-orange-600 hover:text-white transition-colors mr-2" // Add a right margin here
                    >
                      <EyeIcon className="w-5 h-5" />
                    </button>
                    {permissions.role === "superAdmin" && (
                      <button
                        onClick={() => {
                          console.log("exhibition clicked ", exhibition._id);
                          handleDeleteexhibition(exhibition._id);
                        }}
                        className="px-3 py-1 mx-1 text-red-500 hover:text-white rounded hover:bg-red-600 transition-colors"
                      >
                        <Trash2Icon className="w-5 h-5" />
                      </button>
                    )}

                    {permissions.permissions.event.update && (
                      <button
                        onClick={() => openUpdateModal(exhibition)} // Pass exhibition data to openUpdateModal
                        className="px-3 py-1 text-primary hover:bg-primary hover:text-white rounded transition-colors"
                      >
                        <Pen className="w-5 h-5" />
                      </button>
                    )}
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
          Showing {indexOfFirstexhibition + 1} to{" "}
          {Math.min(indexOfLastexhibition, filteredexhibitions.length)} of{" "}
          {filteredexhibitions.length} Exhibitions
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

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
            <h2 className="text-xl font-semibold mb-4">exhibition Details</h2>

            {/* Display Product Images Carousel */}
            <div className="mb-4 relative">
              {selectedexhibition?.bannerImage?.length ? (
                <>
                  <img
                    src={`${selectedexhibition.bannerImage}`}
                    // alt={`Product Image ${currentIndex + 1}`}
                    alt="exhibition image"
                    className="w-full h-40 object-contain rounded"
                  />
                </>
              ) : (
                <span>No image available</span>
              )}
            </div>

            {/* Display Product Name */}
            <div className="mb-4">
              <strong>Title: </strong> {selectedexhibition?.title || "No data"}
            </div>
            <div className="mb-4">
              <strong>Link: </strong> {selectedexhibition?.link || "No data"}
            </div>
            <div className="mb-4">
              <strong>Location: </strong>{" "}
              {selectedexhibition?.location || "No data"}
            </div>
            <div className="mb-4">
              <strong>Date: </strong>
              {selectedexhibition?.schedule?.fromDate &&
              selectedexhibition?.schedule?.toDate
                ? `${formatDate(
                    selectedexhibition.schedule.fromDate
                  )} - ${formatDate(selectedexhibition.schedule.toDate)}`
                : "No data"}
            </div>
            <div className="mb-4">
              <strong>Time: </strong>
              {selectedexhibition?.time || "No data"}
            </div>
            <div className="mb-4">
              <strong>Status: </strong>
              {selectedexhibition?.status || "No data"}
            </div>
            <div className="mb-4">
              <strong>Description1: </strong>
              {selectedexhibition?.description1 || "No data"}
            </div>
            <div className="mb-4">
              <strong>Description2: </strong>
              {selectedexhibition?.description2 || "No data"}
            </div>
            <div className="mb-4">
              <strong>Description2: </strong>
              {selectedexhibition?.description3 || "No data"}
            </div>

            {/* Buttons */}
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

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}

      {isexhibitionAddModalOpen && (
        <AddExhibition
          isOpen={isexhibitionAddModalOpen}
          onClose={closeAddexhibitionModal}
          onAddexhibition={() => {
            fetchexhibitions();
            closeAddexhibitionModal();
          }}
        />
      )}
      {isUpdateexhibitionModalOpen && (
        <UpdateEventForm
          isOpen={isUpdateexhibitionModalOpen}
          onClose={closeUpdateModal}
          exhibitionData={selectedexhibition} // Pass selected exhibition data to modal
          fetchexhibitions={fetchexhibitions} // Pass the fetchexhibitions function to modal
        />
      )}
    </div>
  );
};

export default ExhibitionTables;
