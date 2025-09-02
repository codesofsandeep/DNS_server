// services/api.js
import axios from "axios";
import { getAuthToken } from "../utils/authUtils";

const API = axios.create({
    baseURL: "http://localhost:8000/api", // change to your backend
});

API.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default API;
