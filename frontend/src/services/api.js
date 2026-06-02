import axios from "axios";

export const backendAPI = axios.create({
    baseURL: "http://127.0.0.1:8000"
});

export const chatbotAPI = axios.create({
    baseURL: "http://127.0.0.1:5000"
});