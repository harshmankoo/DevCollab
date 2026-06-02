import axios from "axios";
import dotenv from "dotenv";

dotenv.config();
console.log("Backend URL:", process.env.VITE_BACKEND_URL + "/api");

const axiosInstance = axios.create({
  baseURL: process.env.VITE_BACKEND_URL + "/api",
  withCredentials: true,
});

export default axiosInstance;