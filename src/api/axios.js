import axios from "axios";

const API_BASE_URL = "https://eventregistrationmanagementsystem-api.onrender.com";

console.log("[EventSphere] API Base URL:", API_BASE_URL);

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("ers_token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;
