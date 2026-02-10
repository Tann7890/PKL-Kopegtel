import { addUser, editUser, deleteUser } from "./userService";

export const handleAddUser = async (e, newUser, fetchUsers, closeModal) => {
  e.preventDefault();
  try {
    await addUser(newUser);
    fetchUsers();
    closeModal();
    alert("User berhasil ditambahkan!");
  } catch (error) {
    alert("Gagal menambahkan user!");
    console.error(error);
  }
};

export const handleEditUser = async (
  e,
  currentUser,
  newUser,
  fetchUsers,
  closeModal
) => {
  e.preventDefault();
  if (!currentUser) return;

  try {
    await editUser(currentUser.id, newUser);
    fetchUsers();
    closeModal();
    alert("User berhasil diperbarui!");
  } catch (error) {
    alert("Gagal memperbarui user!");
    console.error(error);
  }
};

export const handleDeleteUser = async (id, fetchUsers) => {
  const isConfirmed = window.confirm(
    "Apakah Anda yakin ingin menghapus pengguna ini?"
  );
  if (!isConfirmed) return;

  try {
    await deleteUser(id);
    fetchUsers();
    alert("User berhasil dihapus!");
  } catch (error) {
    alert("Gagal menghapus user!");
    console.error(error);
  }
};

export const handleSearch = (
  e,
  users,
  setUsers,
  fetchUsers,
  setSearchKeyword
) => {
  const keyword = e.target.value.toLowerCase();
  setSearchKeyword(keyword);
  if (!keyword.trim()) return fetchUsers();
  setUsers(
    users.filter(
      (user) =>
        user.email.toLowerCase().includes(keyword) ||
        user.username.toLowerCase().includes(keyword)
    )
  );
};
