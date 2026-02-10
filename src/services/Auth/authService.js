import api from "../../utils/apiConfig";

export const loginUser = async (username, password) => {
  return api.post("/auth", { username, password });
};

export const logout = async () => {
  try {
    await api.post("/logout");
    localStorage.clear();
    window.location.href = "/";
  } catch (error) {
    console.error("Logout failed:", error);
  }
};

export const getUser = async () => {
  try {
    const response = await api.get("/auth/me");
    return response.data.success ? response.data.user : null;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
};
