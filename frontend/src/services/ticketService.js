import { backendAPI } from "./api";

export const createTicket = async (ticketData) => {
    return await backendAPI.post("/tickets/create", ticketData);
};

export const getMyTickets = async (userId) => {
    return await backendAPI.get(`/tickets/my/${userId}`);
};

export const getTicketById = async (ticketId) => {
    return await backendAPI.get(`/tickets/${ticketId}`);
};

export const getAllTickets = async () => {
    return await backendAPI.get("/admin/tickets");
};

export const getAdminStats = async () => {
    return await backendAPI.get("/admin/stats");
};

export const updateTicketStatus = async (ticketId, status) => {
    return await backendAPI.put(`/admin/tickets/${ticketId}/status?status=${status}`);
};

export const getTicketComments = async (ticketId) => {
    return await backendAPI.get(`/tickets/${ticketId}/comments`);
};

export const deleteTicket = async (ticketId) => {
    return await backendAPI.delete(`/tickets/${ticketId}`);
};

export const assignTicket = async (ticketId, assignedTo) => {
    return await backendAPI.put(`/admin/tickets/${ticketId}/assign`, {
        assigned_to: assignedTo
    });
};

export const getTeamMembers = async () => {
    return await backendAPI.get("/admin/team-members");
};

export const addComment = async (commentData) => {
    return await backendAPI.post("/admin/comments", commentData);
};