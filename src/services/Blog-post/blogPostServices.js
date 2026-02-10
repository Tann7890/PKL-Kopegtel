import api from "../../utils/apiConfig";

// 🔵 GET: Ambil semua blog posts
export const getBlogPosts = async () => {
  try {
    const response = await api.get("/blogpost", { withCredentials: true });
    return response.data.data;
  } catch (error) {
    console.error(
      "Error fetching blog posts:",
      error.response?.data || error.message
    );
    return [];
  }
};

// 🔵 GET: Ambil blog post berdasarkan slug
export const getBlogPostBySlug = async (slug) => {
  try {
    const response = await api.get(`/blogpost/${slug}`, {
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    console.error(
      "Error fetching blog post by slug:",
      error.response?.data || error.message
    );
    return null;
  }
};

// 🟢 POST: Tambah blog post baru dengan upload gambar
export const addBlogPost = async (blogPostData) => {
  try {
    const formData = new FormData();
    formData.append("title", blogPostData.title);
    formData.append("content", blogPostData.content);
    formData.append("image", blogPostData.image); // Gambar harus dalam bentuk File

    await api.post("/blogpost", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    console.error(
      "Error adding blog post:",
      error.response?.data || error.message
    );
  }
};

// 🟡 PUT: Update blog post berdasarkan ID (termasuk gambar opsional)
export const editBlogPost = async (id, blogPostData) => {
  try {
    const formData = new FormData();
    formData.append("title", blogPostData.title);
    formData.append("content", blogPostData.content);

    // Jika ada gambar baru, tambahkan ke FormData
    if (blogPostData.image && blogPostData.image instanceof File) {
      formData.append("image", blogPostData.image);
    }

    await api.put(`/blogpost/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });

    console.log("Blog post updated successfully");
  } catch (error) {
    console.error(
      "Error updating blog post:",
      error.response?.data?.message || error.message
    );
  }
};

// 🔴 DELETE: Hapus blog post berdasarkan ID
export const deleteBlogPost = async (id) => {
  try {
    await api.delete(`/blogpost/${id}`, { withCredentials: true });
  } catch (error) {
    console.error(
      "Error deleting blog post:",
      error.response?.data || error.message
    );
  }
};
