import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3030/api",
  withCredentials: true, // Supaya cookie dikirim otomatis
});

export default api;
