import { backendAPI } from "./api";

export const registerUser = async (userData) => {
    return await backendAPI.post("/auth/register", userData);
};

export const loginUser = async (userData) => {
    return await backendAPI.post("/auth/login", userData);
};  