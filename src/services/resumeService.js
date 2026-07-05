import axios from "axios";

// =====================================
// Axios Instance
// =====================================

const API = axios.create({

  baseURL: "http://localhost:5000/api",

});

// =====================================
// Add JWT Token Automatically
// =====================================

API.interceptors.request.use(

  (config) => {

    const token = localStorage.getItem("token");

    if (token) {

      config.headers.Authorization = `Bearer ${token}`;

    }

    return config;

  },

  (error) => {

    return Promise.reject(error);

  }

);

// =====================================
// Resume APIs
// =====================================

// Create Resume

export const createResume = (data) =>
  API.post("/resume", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

// Get Logged In User Resume

export const getResume = () => {

  return API.get("/resume");

};

// Update Resume

export const updateResume = (data) =>
  API.put("/resume", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

// Delete Resume

export const deleteResume = () => {

  return API.delete("/resume");

};

// =====================================
// Default Export
// =====================================

export default API;