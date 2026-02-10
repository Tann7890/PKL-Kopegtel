import api from "../../utils/apiConfig";

// 🔵 GET: Ambil semua layanan
export const getServices = async () => {
  try {
    const response = await api.get("/service", { withCredentials: true });
    return response.data.data;
  } catch (error) {
    console.error(
      "Error fetching services:",
      error.response?.data || error.message
    );
    return [];
  }
};

// 🟢 POST: Tambah layanan baru dengan upload gambar
export const addService = async (serviceData) => {
  try {
    const formData = new FormData();
    formData.append("title", serviceData.title);
    formData.append("desc", serviceData.desc);
    formData.append("image", serviceData.image); // Gambar harus dalam bentuk File

    await api.post("/service", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    console.error(
      "Error adding service:",
      error.response?.data || error.message
    );
  }
};

// 🟡 PUT: Update layanan berdasarkan ID (termasuk gambar opsional)
export const editService = async (id, serviceData) => {
  try {
    const formData = new FormData();
    formData.append("title", serviceData.title);
    formData.append("desc", serviceData.desc);
    if (serviceData.image) {
      formData.append("image", serviceData.image); // Hanya tambahkan jika ada gambar baru
    }

    await api.put(`/service/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    console.error(
      "Error updating service:",
      error.response?.data || error.message
    );
  }
};

// 🔴 DELETE: Hapus layanan berdasarkan ID
export const deleteService = async (id) => {
  try {
    await api.delete(`/service/${id}`, { withCredentials: true });
  } catch (error) {
    console.error(
      "Error deleting service:",
      error.response?.data || error.message
    );
  }
};
