import React, { useState, useEffect } from "react";
import { Eye, Trash2Icon, ChevronDown, Search } from "lucide-react";
import AddPrivilegeModal from "./modals/AddPrivilageModal";

const PrivilegeManagement = () => {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedPrivilege, setSelectedPrivilege] = useState(null);
	const [showStatusDropdown, setShowStatusDropdown] = useState(false);
	const [statusFilter, setStatusFilter] = useState("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [currentPage, setCurrentPage] = useState(1);
	const [loading, setLoading] = useState(false);

	// Sample data - replace with your actual data fetching logic
	const [privileges, setPrivileges] = useState([
		// Add more initial data as needed
	]);

	// Pagination logic
	const itemsPerPage = 5;
	const indexOfLastItem = currentPage * itemsPerPage;
	const indexOfFirstItem = indexOfLastItem - itemsPerPage;

	// Filter and search logic
	const filteredPrivileges = privileges.filter((privilege) => {
		const matchesStatus =
			statusFilter === "all" ? true : privilege.isActive === statusFilter;
		const matchesSearch = privilege.role
			.toLowerCase()
			.includes(searchQuery.toLowerCase());
		return matchesStatus && matchesSearch;
	});

	const currentPrivileges = filteredPrivileges.slice(
		indexOfFirstItem,
		indexOfLastItem
	);
	const totalPages = Math.ceil(filteredPrivileges.length / itemsPerPage);

	const handleSearch = (query) => {
		setSearchQuery(query);
		setCurrentPage(1);
	};

	const handlePreviousPage = () => {
		setCurrentPage((prev) => Math.max(prev - 1, 1));
	};

	const handleNextPage = () => {
		setCurrentPage((prev) => Math.min(prev + 1, totalPages));
	};

	const handleStatusUpdate = (id, newStatus) => {
		setPrivileges((prev) =>
			prev.map((priv) =>
				priv.id === id ? { ...priv, isActive: newStatus } : priv
			)
		);
	};

	const openModal = (privilege) => {
		setSelectedPrivilege(privilege);
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
		setSelectedPrivilege(null);
	};

	return (
		<div className="p-6 bg-white rounded-xl shadow-sm">
			<div className="flex justify-between items-center mb-6">
				<h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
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
				<div>Loading...</div>
			) : (
				<div className="w-full overflow-x-auto">
					<table className="w-full text-sm sm:text-base table-auto">
						<thead>
							<tr className="text-center text-gray-500 border-b text-[12px]">
								<th className="pb-4 font-medium">Role</th>
								<th className="pb-4 font-medium">Permissions</th>
								<th className="pb-4 font-medium">Actions</th>
							</tr>
						</thead>
						<tbody>
							{currentPrivileges.map((privilege) => (
								<tr
									key={privilege.id}
									className="border-b text-center border-gray-100 text-[12px]"
								>
									<td className="py-4 text-gray-600 font-semibold">
										{privilege.role}
									</td>
									<td className="py-4">
										<div className="flex flex-wrap gap-2 justify-center">
											{privilege.permissions
												.filter(
													(perm) =>
														perm.create || perm.update || perm.statusChange
												)
												.map((perm) => (
													<span
														key={perm.name}
														className="px-2 py-1 text-xs rounded-full bg-orange-50 text-orange-500"
													>
														{perm.name}
													</span>
												))}
										</div>
									</td>
									<td className="py-4">
										<div className="flex items-center justify-center">
											<div
												className={`w-2.5 h-2.5 rounded-full mr-2 ${
													privilege.isActive ? "bg-green-500" : "bg-red-500"
												}`}
											></div>
											<select
												value={privilege.isActive ? "Active" : "Inactive"}
												onChange={(e) => {
													const newStatus = e.target.value === "Active";
													handleStatusUpdate(privilege.id, newStatus);
												}}
												className="bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
											>
												<option value="Active">Active</option>
												<option value="Inactive">Inactive</option>
											</select>
										</div>
									</td>
									<td className="py-4">
										<button
											onClick={() => openModal(privilege)}
											className="px-3 py-1 mx-1 text-orange-500 hover:text-white rounded hover:bg-orange-600 transition-colors"
										>
											<Eye className="w-5 h-5" />
										</button>
										<button
											onClick={() => handleDeletePrivilege(privilege.id)}
											className="px-3 py-1 mx-1 text-red-500 hover:text-white rounded hover:bg-red-600 transition-colors"
										>
											<Trash2Icon className="w-5 h-5" />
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
				onSubmit={(data) => {
					setPrivileges((prev) => [
						...prev,
						{ id: Date.now(), ...data, isActive: true },
					]);
					closeModal();
				}}
			/>
		</div>
	);
};

export default PrivilegeManagement;
