import api from "../../utils/apiConfig";

const handleRequestError = (error, defaultMessage) => {
  console.error("Product service error:", error.response?.data || error.message);
  throw new Error(error.response?.data?.message || defaultMessage);
};

export const getProducts = async (filters = {}) => {
  try {
    const response = await api.get("/product", {
      params: filters,
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    handleRequestError(error, "Failed to fetch products. Please try again.");
  }
};

export const getProductById = async (id) => {
  try {
    const response = await api.get(`/product/${id}`, {
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    handleRequestError(error, "Failed to fetch product details.");
  }
};

export const getProductCategories = async () => {
  try {
    const response = await api.get("/product/categories", {
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    handleRequestError(error, "Failed to fetch product categories.");
  }
};

export const createProduct = async (payload) => {
  try {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    await api.post("/product", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    handleRequestError(error, "Failed to create product.");
  }
};

export const updateProduct = async (id, payload) => {
  try {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    await api.put(`/product/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    handleRequestError(error, "Failed to update product.");
  }
};

export const deleteProduct = async (id) => {
  try {
    await api.delete(`/product/${id}`, {
      withCredentials: true,
    });
  } catch (error) {
    handleRequestError(error, "Failed to delete product.");
  }
};

