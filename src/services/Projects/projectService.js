// projectService.js
import api from "../../utils/apiConfig";

// 🔵 GET: Ambil semua proyek
export const getProjects = async () => {
  try {
    const response = await api.get("/project", { withCredentials: true });
    return response.data.data;
  } catch (error) {
    console.error(
      "Error fetching projects:",
      error.response?.data || error.message
    );
    return [];
  }
};

// 🟢 POST: Tambah proyek baru dengan upload gambar
export const addProject = async (projectData) => {
  try {
    const formData = new FormData();
    formData.append("title", projectData.title);
    formData.append("desc", projectData.desc);
    formData.append("client", projectData.client);
    formData.append("date", projectData.date);
    formData.append("image", projectData.image); // Gambar harus dalam bentuk File

    await api.post("/project", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    console.error(
      "Error adding project:",
      error.response?.data || error.message
    );
  }
};

// 🟡 PUT: Update proyek berdasarkan ID (termasuk gambar opsional)
export const editProject = async (id, projectData) => {
  try {
    const formData = new FormData();
    formData.append("title", projectData.title);
    formData.append("desc", projectData.desc);
    formData.append("client", projectData.client);

    // Jika tanggal kosong, jangan kirim ke backend (backend akan pakai tanggal lama)
    if (projectData.date) {
      formData.append("date", projectData.date);
    }

    // Jika ada gambar baru, tambahkan ke FormData
    if (projectData.image && projectData.image instanceof File) {
      formData.append("image", projectData.image);
    }

    await api.put(`/project/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log("Project updated successfully");
  } catch (error) {
    console.error(
      "Error updating project:",
      error.response?.data?.message || error.message
    );
  }
};

// 🔴 DELETE: Hapus proyek berdasarkan ID
export const deleteProject = async (id) => {
  try {
    await api.delete(`/project/${id}`, { withCredentials: true });
  } catch (error) {
    console.error(
      "Error deleting project:",
      error.response?.data || error.message
    );
  }
};
