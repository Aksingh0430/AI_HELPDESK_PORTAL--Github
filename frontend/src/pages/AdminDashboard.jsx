import { useEffect, useState } from "react";

import {
    getAllTickets,
    getAdminStats,
    updateTicketStatus,
    deleteTicket,
    assignTicket,
    addComment,
    getTicketComments,
    getTeamMembers
} from "../services/ticketService";

import { Link } from "react-router-dom";

function AdminDashboard() {

    const [tickets, setTickets] = useState([]);
    const [stats, setStats] = useState({});

    const [comments, setComments] = useState({});
    const [ticketComments, setTicketComments] = useState({});

    const [teamMembers, setTeamMembers] = useState([]);

    const [statusFilter, setStatusFilter] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("");

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {

        try {

            const ticketsResponse = await getAllTickets();

            const statsResponse = await getAdminStats();

            const membersResponse = await getTeamMembers();

            const allTickets = ticketsResponse.data.tickets;

            setTickets(allTickets);

            setStats(statsResponse.data);

            setTeamMembers(membersResponse.data.members);

            const commentsData = {};

            await Promise.all(
                allTickets.map(async (ticket) => {
                    const res = await getTicketComments(
                        ticket.ticket_id
                    );
                    commentsData[ticket.ticket_id] =
                        res.data.comments;
                })
            );

            setTicketComments(commentsData);

        } catch (error) {

            console.error(error);

        }
    };

    const changeStatus = async (ticketId, status) => {

        try {

            const response = await updateTicketStatus(
                ticketId,
                status
            );

            alert(response.data.message);

            fetchAdminData();

        } catch (error) {

            console.error(error);

        }
    };

    const handleDelete = async (ticketId) => {

        try {

            const response = await deleteTicket(ticketId);

            alert(response.data.message);

            fetchAdminData();

        } catch (error) {

            console.error(error);

        }
    };

    const handleAssign = async (ticketId, assignedTo) => {

        try {

            if (!assignedTo) {
                return;
            }

            const response = await assignTicket(
                ticketId,
                assignedTo
            );

            alert(response.data.message);

            fetchAdminData();

        } catch (error) {

            console.error(error);

        }
    };

    const handleComment = async (ticketId) => {

        try {

            if (!comments[ticketId]?.trim()) {

                alert("Please enter a comment");

                return;
            }

            const response = await addComment({

                ticket_id: ticketId,

                user_id: 1,

                message: comments[ticketId]

            });

            alert(response.data.message);

            setComments((prev) => ({
                ...prev,
                [ticketId]: ""
            }));

            fetchAdminData();

        } catch (error) {

            console.error(error);

            alert("Failed to add comment");
        }
    };

    const filteredTickets = tickets.filter((ticket) => {

        return (

            (statusFilter === "" ||
                ticket.status === statusFilter) &&

            (categoryFilter === "" ||
                ticket.category === categoryFilter) &&

            (priorityFilter === "" ||
                ticket.priority === priorityFilter)

        );
    });

    return (

        <div style={{ padding: "30px" }}>

            <Link to="/dashboard">
                <button>Back to Dashboard</button>
            </Link>

            <h1>Admin Dashboard</h1>

            <h2>Statistics</h2>

            <p>Total Tickets: {stats.total_tickets}</p>

            <p>Open Tickets: {stats.open_tickets}</p>

            <p>Resolved Tickets: {stats.resolved_tickets}</p>

            <h2>Filter Tickets</h2>

            <select onChange={(e) => setStatusFilter(e.target.value)}>

                <option value="">All Status</option>

                <option value="Open">Open</option>

                <option value="In Progress">In Progress</option>

                <option value="Resolved">Resolved</option>

                <option value="Closed">Closed</option>

            </select>

            &nbsp;&nbsp;

            <select onChange={(e) => setCategoryFilter(e.target.value)}>

                <option value="">All Categories</option>

                <option value="IT">IT</option>

                <option value="HR">HR</option>

                <option value="Finance">Finance</option>

            </select>

            &nbsp;&nbsp;

            <select onChange={(e) => setPriorityFilter(e.target.value)}>

                <option value="">All Priority</option>

                <option value="Low">Low</option>

                <option value="Medium">Medium</option>

                <option value="High">High</option>

            </select>

            <br /><br />

            <h2>All Tickets</h2>

            {filteredTickets.length === 0 && (
                <p>No tickets found.</p>
            )}

            {filteredTickets.map((ticket, index) => (

                <div
                    key={index}
                    className="card"
                >

                    <h3>{ticket.title}</h3>

                    <p>Created By: {ticket.created_by}</p>

                    <p>Category: {ticket.category}</p>

                    <p>Priority: {ticket.priority}</p>

                    <p>Status: {ticket.status}</p>

                    <p>
                        Assigned To:
                        {" "}
                        {ticket.assigned_to}
                    </p>

                    <button
                        onClick={() =>
                            changeStatus(
                                ticket.ticket_id,
                                "In Progress"
                            )
                        }
                    >
                        Mark In Progress
                    </button>

                    <button
                        onClick={() =>
                            changeStatus(
                                ticket.ticket_id,
                                "Resolved"
                            )
                        }
                    >
                        Mark Resolved
                    </button>

                    <button
                        onClick={() =>
                            changeStatus(
                                ticket.ticket_id,
                                "Closed"
                            )
                        }
                    >
                        Mark Closed
                    </button>

                    <button
                        onClick={() =>
                            handleDelete(ticket.ticket_id)
                        }
                    >
                        Delete Ticket
                    </button>

                    <br /><br />

                    <select
                        onChange={(e) =>
                            handleAssign(
                                ticket.ticket_id,
                                e.target.value
                            )
                        }
                    >

                        <option value="">
                            Assign Ticket
                        </option>

                        {teamMembers.map((member) => (

                            <option
                                key={member.user_id}
                                value={member.user_id}
                            >

                                {member.name}
                                {" "}
                                ({member.department})

                            </option>

                        ))}

                    </select>


                    <br /><br />

                    <input
                        type="text"
                        placeholder="Add comment"
                        value={comments[ticket.ticket_id] || ""}
                        onChange={(e) =>
                            setComments({
                                ...comments,
                                [ticket.ticket_id]: e.target.value
                            })
                        }
                    />

                    <button
                        onClick={() =>
                            handleComment(ticket.ticket_id)
                        }
                    >
                        Add Comment
                    </button>

                    <h4>Comments</h4>

                    {ticketComments[ticket.ticket_id]?.length > 0 ? (

                        ticketComments[ticket.ticket_id].map((comment) => (

                            <p key={comment.comment_id}>

                                <b>{comment.user_name}:</b>

                                {" "}

                                {comment.message}

                            </p>

                        ))

                    ) : (

                        <p>No comments yet.</p>

                    )}

                </div>

            ))}

        </div>
    );
}

export default AdminDashboard;