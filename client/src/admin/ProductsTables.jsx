import React, { useState, useEffect } from "react";
import Loader from "../Component/Admin/Common/LoaderAdmin";
import SearchBarBlog from "../Component/User/Blog/Common/SearchBarBlog"
import AddProduct from "../admin/testing/ProductModal";
import UpdateProductModal from "../Component/Admin/Common/Modals/UpdateProductModal";
import { toast } from "react-toastify";

import { ChevronDown, Trash2Icon, Eye } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import config from "../config/config";
import noimage from "../assets/noimage.png";

const ProductsTables = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); // Search by product name
  const [isProductAddModalOpen, setIsProductAddModalOpen] = useState(false);
  const [isUpdateProductModalOpen, setIsUpdateProductModalOpen] =
    useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const { permissions } = useSelector((state) => state.userPermissions);
  const token = localStorage.getItem("token");

  // Filter quotes based on status first
  const filteredProductStatus = products.filter((product) => {
    if (statusFilter === "all") return true; // Show all if filter is 'all'
    return product.isActive == statusFilter; // Otherwise, filter by status
  });

  // Then filter by name search term
  const filteredProducts = filteredProductStatus.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.productCode.toLowerCase().includes(searchTerm.toLowerCase()) // Filter by name
  );
  const productsPerPage = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const response = await fetch(`${config.baseUrl}/api/v1/product`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setProducts(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch products:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);
  const handleEditClick = (product) => {
    setSelectedProduct(product);
    setIsUpdateProductModalOpen(true);
  };

  // Handle closing the update modal
  const handleCloseModal = () => {
    setSelectedProduct(null);
    setIsUpdateProductModalOpen(false);
    fetchProducts();
  };
  // Handle successful product update
  const handleProductUpdate = (updatedProduct) => {
    // Update the local state with the updated product
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product._id === updatedProduct._id ? updatedProduct : product
      )
    );

    // Show success message
    toast.success("Product updated successfully");

    // Close the modal
    handleCloseModal();

    // Optionally refresh the entire product list
    fetchProducts();
  };
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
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

  const openModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  // Handle Add Product Modal
  const openAddProductModal = () => {
    setIsProductAddModalOpen(true);
  };

  const closeAddProductModal = () => {
    setIsProductAddModalOpen(false);
  };
  const openUpdateModal = () => {
    setIsModalOpen(false); // Close previous modal
    // Set the selected product for the update modal
    setIsUpdateProductModalOpen(true);
  };
  const closeUpdateModal = () => {
    setIsUpdateProductModalOpen(false);
    fetchProducts();
  };

  const [currentIndex, setCurrentIndex] = useState(0);
  const handleDeleteProduct = async (productId) => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/product/delete/${productId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Pass Bearer token
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      const data = await response.json();
      // console.log("Delete response:", data);

      // Remove the deleted product from the state
      setProducts((prevProducts) =>
        prevProducts.filter((product) => product._id !== productId)
      );

      // Show success message
      toast.success("Product deleted successfully");
    } catch (error) {
      console.error("Error deleting product:", error);
      toast.error("Failed to delete product");
    }
  };
  const handleNext = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex + 1) % selectedProduct.images.length
    );
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + selectedProduct.images.length) %
        selectedProduct.images.length
    );
  };

  //For updating product status
  const updateProductStatus = async (productId, isActive) => {
    // Convert boolean to string to match Postman format
    const isActiveString = String(isActive);

    // console.log("Updating product status with:", {
    // 	productId,
    // 	isActive: isActiveString, // Now sending "true" or "false" as string
    // });

    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/product/status-change/${productId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Pass Bearer token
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
        throw new Error("Failed to update product status");
      }

      const data = await response.json();
      // console.log("Response data:", data);

      // Call the callback to update the UI
      fetchProducts();
    } catch (error) {
      console.error("Error updating product status:", error);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Products
        </h2>
        <div className="flex items-center gap-2">
          <SearchBarBlog
            placeholder="Search by name/code"
            onSearch={handleSearch}
          />
          {permissions.permissions.product?.create && (
            <button
              onClick={openAddProductModal}
              className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
            >
              + Add Product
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
                <th className="pb-4 font-medium">Product Code</th>
                <th className="pb-4 font-medium">Name</th>
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Brand</th>
                <th className="pb-4 font-medium">Material</th>
                <th className="pb-4 font-medium">Quantity</th>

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
                              setStatusFilter(true);
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Active
                          </div>
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter(false);
                              setShowStatusDropdown(false);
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
              {currentProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b text-center border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600 font-semibold">
                    {product?.productCode}
                  </td>
                  <td className="py-4 text-gray-600 px-2">{product?.name}</td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap px-2">
                    {product?.description}
                  </td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
                    {product?.brand}
                  </td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
                    {product?.material}
                  </td>
                  <td className="py-4 text-gray-600">
                    {product?.packageQuantity}
                  </td>

                  <td className="py-4">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${
                            product.isActive ? "bg-green-500" : "bg-red-500"
                          } ${
                            !permissions.permissions.product?.statusChange
                              ? "mr-0"
                              : "mr-2"
                          }`}
                        ></div>
                        {permissions.permissions.product?.statusChange && (
                          <select
                            value={product.isActive ? "Active" : "Inactive"}
                            onChange={(e) => {
                              const newStatus = e.target.value;
                              // console.log("Selected status:", newStatus);
                              updateProductStatus(
                                product._id,
                                newStatus === "Active"
                              );
                            }}
                            className="bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option
                              value={product.isActive ? "Active" : "Inactive"}
                              disabled
                            >
                              {product.isActive ? "Active" : "Inactive"}
                            </option>
                            {product.isActive ? (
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
                      onClick={() => openModal(product)}
                      className="px-3 py-1 mx-1 text-orange-500  hover:text-white rounded hover:bg-orange-600 transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {permissions.role === "superAdmin" ? (
                      <button
                        onClick={() => {
                          if (
                            window.confirm(
                              "Do you really want to delete this product?"
                            )
                          ) {
                            handleDeleteProduct(product._id);
                          }
                        }}
                        className="px-3 py-1 mx-1 text-red-500 hover:text-white rounded hover:bg-red-600 transition-colors"
                      >
                        <Trash2Icon className="w-5 h-5" />
                      </button>
                    ) : (
                      ""
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">
          Showing {indexOfFirstProduct + 1} to{" "}
          {Math.min(indexOfLastProduct, filteredProducts.length)} of{" "}
          {filteredProducts.length} products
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
            <h2 className="text-xl font-semibold mb-4">Product Details</h2>

            {/* Display Product Images Carousel */}
            <div className="mb-4 relative">
              {selectedProduct?.images?.length ? (
                <>
                  <img
                    src={`${selectedProduct.images[currentIndex]}`}
                    alt={`Product Image ${currentIndex + 1}`}
                    className="w-full h-40 object-contain rounded"
                    onError={(e) => {
                      e.target.src = noimage;
                    }}
                  />
                  <button
                    onClick={handlePrev}
                    className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full"
                  >
                    ❮
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full"
                  >
                    ❯
                  </button>
                  <div className="flex justify-center mt-2">
                    {selectedProduct.images.map((_, index) => (
                      <div
                        key={index}
                        className={`h-2 w-2 rounded-full mx-1 cursor-pointer ${
                          currentIndex === index ? "bg-primary" : "bg-gray-300"
                        }`}
                        onClick={() => setCurrentIndex(index)}
                      />
                    ))}
                  </div>
                </>
              ) : (
                <span>No image available</span>
              )}
            </div>

            {/* Display Product Name */}
            <div className="mb-4">
              <strong>Product:</strong> {selectedProduct?.name || "No data"}
            </div>

            {/* Display Product Description */}
            <div className="mb-4">
              <strong>Description:</strong>{" "}
              {selectedProduct?.description || "No data"}
            </div>

            {/* Display Product Category */}
            <div className="mb-4">
              <strong>Category:</strong>{" "}
              {selectedProduct?.category?.name || "No data"}
            </div>

            {/* Display Colors */}
            <div className="mb-4">
              <strong>Colors:</strong>
              <div className="flex items-center gap-2 mt-2">
                {(() => {
                  let colors = [];
                  try {
                    const colorsString = Array.isArray(selectedProduct?.colors)
                      ? selectedProduct.colors[0]
                      : selectedProduct?.colors;
                    colors = JSON.parse(colorsString || "[]");
                  } catch (error) {
                    console.error("Error parsing colors:", error);
                  }

                  return colors.length > 0 ? (
                    colors.map((color) => (
                      <div
                        key={color.id}
                        className="w-6 h-6 rounded-full border border-gray-300" // Added border here
                        style={{ backgroundColor: color.hex }}
                      ></div>
                    ))
                  ) : (
                    <span>No colors available</span>
                  );
                })()}
              </div>
            </div>

            {/* Display Product Code */}
            <div className="mb-4">
              <strong>Product Code:</strong>{" "}
              {selectedProduct?.productCode || "No data"}
            </div>

            {/* Display Brand */}
            <div className="mb-4">
              <strong>Brand:</strong> {selectedProduct?.brand || "No data"}
            </div>

            {/* Display Material */}
            <div className="mb-4">
              <strong>Material:</strong>{" "}
              {selectedProduct?.material || "No data"}
            </div>

            {/* Display Package Quantity */}
            <div className="mb-4">
              <strong>Package Quantity:</strong>{" "}
              {selectedProduct?.packageQuantity || "No data"}
            </div>

            {/* Display Special Feature */}
            <div className="mb-4">
              <strong>Special Feature:</strong>{" "}
              {selectedProduct?.specialFeature || "No data"}
            </div>

            {/* Display Recommended Usage */}
            <div className="mb-4">
              <strong>Recommended Usage:</strong>{" "}
              {selectedProduct?.recommendedUsage || "No data"}
            </div>

            {/* Display Recommended Surface */}
            <div className="mb-4">
              <strong>Recommended Surface:</strong>{" "}
              {selectedProduct?.recommendedSurface || "No data"}
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
              {permissions.permissions.product?.update && (
                <button
                  onClick={() => openUpdateModal()} // Open modal on click
                  className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-80 transition-colors"
                >
                  Update
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {isProductAddModalOpen && (
        <AddProduct
          isOpen={isProductAddModalOpen}
          onClose={closeAddProductModal}
          onAddProduct={() => {
            fetchProducts(); // Refresh product list
            closeAddProductModal();
          }}
        />
      )}
      {isUpdateProductModalOpen && (
        <UpdateProductModal
          isOpen={isUpdateProductModalOpen}
          onClose={closeUpdateModal}
          productData={selectedProduct}
          onUpdate={handleProductUpdate}

          // Pass the product data to modal
        />
      )}
    </div>
  );
};

export default ProductsTables;
