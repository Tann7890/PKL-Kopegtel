import api from "../../utils/apiConfig";

const handleRequestError = (error, defaultMessage) => {
  console.error("Ads service error:", error.response?.data || error.message);
  throw new Error(error.response?.data?.message || defaultMessage);
};

export const getAds = async (filters = {}) => {
  try {
    const response = await api.get("/ads", {
      params: filters,
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    handleRequestError(error, "Failed to fetch ads. Please try again.");
  }
};

export const getActiveAds = async (filters = {}) => {
  try {
    const response = await api.get("/ads/active", {
      params: filters,
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    handleRequestError(error, "Failed to fetch active ads.");
  }
};

export const getAdById = async (id) => {
  try {
    const response = await api.get(`/ads/${id}`, {
      withCredentials: true,
    });
    return response.data.data;
  } catch (error) {
    handleRequestError(error, "Failed to fetch ad.");
  }
};

export const createAd = async (payload) => {
  try {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        // Jika ads_type adalah "video", jangan append image
        if (key === "image" && payload.ads_type === "video") {
          return;
        }
        // Jika ads_type adalah "image", jangan append video_url
        if (key === "video_url" && payload.ads_type === "image") {
          return;
        }
        // Handle boolean values
        if (typeof value === "boolean") {
          formData.append(key, value.toString());
        } else {
          formData.append(key, value);
        }
      }
    });

    await api.post("/ads", formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    handleRequestError(error, "Failed to create ad.");
  }
};

export const updateAd = async (id, payload) => {
  try {
    const formData = new FormData();

    Object.entries(payload).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        // Jika ads_type adalah "video", jangan append image
        if (key === "image" && payload.ads_type === "video") {
          return;
        }
        // Jika ads_type adalah "image", jangan append video_url
        if (key === "video_url" && payload.ads_type === "image") {
          return;
        }
        // Handle boolean values
        if (typeof value === "boolean") {
          formData.append(key, value.toString());
        } else {
          formData.append(key, value);
        }
      }
    });

    await api.put(`/ads/${id}`, formData, {
      withCredentials: true,
      headers: { "Content-Type": "multipart/form-data" },
    });
  } catch (error) {
    handleRequestError(error, "Failed to update ad.");
  }
};

export const deleteAd = async (id) => {
  try {
    await api.delete(`/ads/${id}`, {
      withCredentials: true,
    });
  } catch (error) {
    handleRequestError(error, "Failed to delete ad.");
  }
};

