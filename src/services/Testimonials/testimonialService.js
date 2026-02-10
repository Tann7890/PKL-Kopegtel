// testimonialService.js
import api from "../../utils/apiConfig";

// 🔵 GET: Ambil semua testimonial
export const getTestimonials = async () => {
  try {
    const response = await api.get("/testimonial", { withCredentials: true });
    return response.data.data;
  } catch (error) {
    console.error(
      "Error fetching testimonials:",
      error.response?.data || error.message
    );
    return [];
  }
};

// 🟢 POST: Tambah testimonial baru dengan upload gambar
export const addTestimonial = async (testimonialData) => {
  try {
    const formData = new FormData();
    formData.append("client_name", testimonialData.client_name);
    formData.append("position", testimonialData.position);
    formData.append("message", testimonialData.message);
    formData.append("rating", testimonialData.rating);
    if (testimonialData.photo) {
      formData.append("photo", testimonialData.photo);
    }

    await api.post("/testimonial", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    console.error(
      "Error adding testimonial:",
      error.response?.data || error.message
    );
  }
};

// 🟡 PUT: Update testimonial berdasarkan ID (termasuk gambar opsional)
export const editTestimonial = async (id, testimonialData) => {
  try {
    const formData = new FormData();
    formData.append("client_name", testimonialData.client_name);
    formData.append("position", testimonialData.position);
    formData.append("message", testimonialData.message);
    formData.append("rating", testimonialData.rating);
    if (testimonialData.photo && testimonialData.photo instanceof File) {
      formData.append("photo", testimonialData.photo);
    }

    await api.put(`/testimonial/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    console.error(
      "Error updating testimonial:",
      error.response?.data?.message || error.message
    );
  }
};

// 🔴 DELETE: Hapus testimonial berdasarkan ID
export const deleteTestimonial = async (id) => {
  try {
    await api.delete(`/testimonial/${id}`, { withCredentials: true });
  } catch (error) {
    console.error(
      "Error deleting testimonial:",
      error.response?.data || error.message
    );
  }
};
