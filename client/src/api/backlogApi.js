import axiosInstance from "./axios";

const API_URL = "http://localhost:5000/api/backlog";

export const getTasks = () => axiosInstance.get(API_URL);

export const createTask = (taskData) => axiosInstance.post(API_URL, taskData);

export const updateTask = (id, updatedData) =>
  axiosInstance.put(`${API_URL}/${id}`, updatedData);

export const deleteTask = (id) => axiosInstance.delete(`${API_URL}/${id}`);