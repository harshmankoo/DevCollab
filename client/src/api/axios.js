import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
});

console.log("Backend URL:", import.meta.env.VITE_BACKEND_URL);

export default axiosInstance;