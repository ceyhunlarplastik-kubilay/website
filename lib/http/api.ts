import axios from "axios";

export const api = axios.create({
    baseURL: "/api",
    withCredentials: true,
    timeout: 15_000,
});

// İstersen burada Clerk token ekleyen interceptor da koyarsın (sonraki adım)
