import axios from "axios";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  // Use a relative base URL so it works on any port and domain
  // (e.g., localhost:3000, localhost:3001, or your deployed URL).
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Ensure cookies are sent with requests
});

axiosInstance.interceptors.request.use((config) => {
  const token = Cookies.get("session_id");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
