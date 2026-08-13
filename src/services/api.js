import axios from "axios";

const api = axios.create({
  baseURL: "https://inventory-management-backend-production-e358.up.railway.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT to every request
api.interceptors.request.use(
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


// Handle API responses/errors
api.interceptors.response.use(
  (response) => {
    return response;
  },

  (error) => {

    if (error.response) {

      const status = error.response.status;

      // Token expired / invalid
      if (status === 401) {

        localStorage.removeItem("token");

        window.location.href = "/login";

        return Promise.reject(error);
      }

      // User does not have permission
      if (status === 403) {

        console.error(
          "Access denied: You do not have permission to perform this action."
        );

        return Promise.reject(error);
      }

    }

    return Promise.reject(error);
  }
);

export default api;