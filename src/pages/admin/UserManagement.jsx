import React, { useState } from "react";
import { FaUsers } from "react-icons/fa";
import Layout from "../../components/Layouts/PanelLayout";
import useUsers from "../../hooks/useUsers";
import Table from "../../components/Tables/UserTable";
import SearchBar from "../../components/UI/SearchBar";
import Modal from "../../components/UI/Modal";
import usePagination from "../../services/Pagination/paginationHandler";
import {
  handleAddUser,
  handleEditUser,
  handleDeleteUser,
  handleSearch,
} from "../../services/Users/userHandlers";
import Button from "../../components/UI/Button";
import Pagination from "../../components/UI/Pagination";
import LoadingSpinner from "../../components/UI/LoadingSpinner";

const UserManagement = () => {
  const { users, setUsers, fetchUsers } = useUsers();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [isLoading, setIsLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });

  const { paginatedData, currentPage, nextPage, prevPage } = usePagination(
    users,
    10
  );
  const totalPages = Math.ceil(users.length / 10);

  const openAddModal = () => {
    setModalMode("add");
    setNewUser({ username: "", email: "", password: "", role: "" });
    setIsModalOpen(true);
  };

  const openEditModal = (user) => {
    setModalMode("edit");
    setNewUser({ ...user, password: "" });
    setCurrentUser(user);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (modalMode === "add") {
        await handleAddUser(e, newUser, fetchUsers, closeModal);
      } else {
        await handleEditUser(e, currentUser, newUser, fetchUsers, closeModal);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      {isLoading && <LoadingSpinner />}
      <div className="p-4 md:p-6 lg:p-8">
        <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
          <FaUsers className="text-xl md:text-2xl lg:text-3xl text-blue-600" />
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-gray-800">
              User Management
            </h1>
            <p className="text-gray-600 text-xs">
              Manajemen pengguna yang efisien, Tambahkan dan kelola akun
              administrator serta editor dengan kontrol penuh
            </p>
          </div>
        </div>

        <div className="border-b mb-4 md:mb-6"></div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between mb-4">
          <SearchBar
            value={searchKeyword}
            onChange={(e) =>
              handleSearch(e, users, setUsers, fetchUsers, setSearchKeyword)
            }
          />
          <Button
            onClick={openAddModal}
            className="bg-blue-600 text-white font-light text-xs px-5 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-500 transition duration-200 shadow-md"
          >
            + Add User
          </Button>
        </div>

        {paginatedData.length > 0 ? (
          <>
            <Table
              users={paginatedData}
              onDelete={async (id) => {
                setIsLoading(true);
                await handleDeleteUser(id, fetchUsers);
                setIsLoading(false);
              }}
              onEdit={openEditModal}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onNext={nextPage}
              onPrev={prevPage}
            />
          </>
        ) : (
          <div className="text-center text-gray-600 mt-6 md:mt-10">
            <p className="text-base md:text-lg">🚀 No users found.</p>
            <p className="text-xs md:text-sm">
              Tambahkan pengguna baru untuk mengelola akses ke sistem.
            </p>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal}>
        <h2 className="text-base md:text-lg font-semibold text-gray-700 mb-3 md:mb-4 text-center">
          {modalMode === "add" ? "Add User" : "Edit User"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-2.5 md:space-y-3">
          <input
            type="text"
            placeholder="Username"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            required
          />
          <select
            className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            required
          >
            <option value="">Select Role</option>
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
          {modalMode === "add" && (
            <input
              type="password"
              placeholder="Password"
              className="w-full px-3 md:px-4 py-2 text-sm md:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={newUser.password}
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              required
            />
          )}
          <div className="flex flex-col sm:flex-row justify-end gap-2 md:gap-3 pt-2">
            <Button
              onClick={closeModal}
              className="bg-gray-500 text-white px-4 py-2 text-sm md:text-base rounded-lg hover:bg-gray-600 transition"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 text-sm md:text-base rounded-lg hover:bg-blue-700 transition"
              disabled={isLoading}
            >
              {isLoading
                ? "Processing..."
                : modalMode === "add"
                ? "Add User"
                : "Save Changes"}
            </Button>
          </div>
        </form>
      </Modal>
    </Layout>
  );
};

export default UserManagement;
