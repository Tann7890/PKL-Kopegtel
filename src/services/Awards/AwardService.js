import api from "../../utils/apiConfig";

// 🔵 GET: Ambil semua penghargaan
export const getAwards = async () => {
  try {
    const response = await api.get("/award", { withCredentials: true });
    return response.data.data;
  } catch (error) {
    console.error(
      "Error fetching awards:",
      error.response?.data || error.message
    );
    return [];
  }
};

// 🟢 POST: Tambah penghargaan baru dengan upload gambar
export const addAward = async (awardData) => {
  try {
    const formData = new FormData();
    formData.append("title", awardData.title);
    formData.append("desc", awardData.desc);

    console.log("date_received (before processing):", awardData.date_received);

    if (awardData.date_received) {
      const formattedDate = awardData.date_received; // Use date_received here
      formData.append("date_received", formattedDate);
      console.log("date_received (formatted):", formattedDate);
    }

    formData.append("image", awardData.image); // Make sure `image` is a file

    await api.post("/award", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log("Award added successfully!");
  } catch (error) {
    console.error("Error adding award:", error.response?.data || error.message);
  }
};

// 🟡 PUT: Update penghargaan berdasarkan ID (termasuk gambar opsional)
export const editAward = async (id, awardData) => {
  try {
    const formData = new FormData();
    formData.append("title", awardData.title);
    formData.append("desc", awardData.desc);

    if (awardData.date_received) {
      formData.append("date_received", awardData.date_received); // Use date_received here
    }

    if (awardData.image && typeof awardData.image !== "string") {
      formData.append("image", awardData.image);
    }

    await api.put(`/award/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log("Award updated successfully");
  } catch (error) {
    console.error(
      "Error updating award:",
      error.response?.data?.message || error.message
    );
  }
};

// 🔴 DELETE: Hapus penghargaan berdasarkan ID
export const deleteAward = async (id) => {
  try {
    await api.delete(`/award/${id}`, { withCredentials: true });
  } catch (error) {
    console.error(
      "Error deleting award:",
      error.response?.data || error.message
    );
  }
};
