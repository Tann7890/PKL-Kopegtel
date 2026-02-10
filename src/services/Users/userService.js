import axios from "axios";
import api from "../../utils/apiConfig";

export const getUsers = async () => {
  try {
    const response = await api.get("/user", {
      withCredentials: true,
    });
    return response.data.users;
  } catch (error) {
    console.error(
      "Error fetching users:",
      error.response?.data || error.message
    );
    return [];
  }
};

export const addUser = async (userData) => {
  try {
    await api.post("/user", userData, {
      withCredentials: true,
    });
  } catch (error) {
    console.error("Error adding user:", error.response?.data || error.message);
  }
};

export const editUser = async (id, userData) => {
  try {
    // Hapus password jika kosong agar tidak dikirim ke backend
    if (!userData.password?.trim()) {
      delete userData.password;
    }

    await api.put(`/user/${id}`, userData, {
      withCredentials: true,
    });
  } catch (error) {
    console.error(
      "Error updating user:",
      error.response?.data || error.message
    );
  }
};

export const deleteUser = async (id) => {
  try {
    await api.delete(`/user/${id}`, {
      withCredentials: true,
    });
  } catch (error) {
    console.error(
      "Error deleting user:",
      error.response?.data || error.message
    );
  }
};
