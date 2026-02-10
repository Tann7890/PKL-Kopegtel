// services/contactService.js
import api from "../../utils/apiConfig";

export const getContacts = async () => {
    try {
      const response = await api.get("/contact");
      console.log("Fetched contacts:", response.data); // Debugging
      return response.data.data;
    } catch (error) {
      console.error("Error fetching contacts:", error.response?.data || error.message);
      throw new Error("Failed to fetch contacts"); // Melempar error agar bisa ditangani di UI
    }
  };
  

export const addContact = async (contactData) => {
  try {
    await api.post("/contact", contactData);
  } catch (error) {
    console.error(
      "Error adding contact:",
      error.response?.data || error.message
    );
  }
};

export const deleteContact = async (id) => {
  try {
    await api.delete(`/contact/${id}`);
  } catch (error) {
    console.error(
      "Error deleting contact:",
      error.response?.data || error.message
    );
  }
};
