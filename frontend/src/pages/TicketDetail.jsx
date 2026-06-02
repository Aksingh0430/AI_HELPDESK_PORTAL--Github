import { useEffect, useState } from "react";

import { useParams, Link } from "react-router-dom";

import {
    getTicketById,
    getTicketComments
} from "../services/ticketService";

function TicketDetail() {

    const { id } = useParams();

    const [ticket, setTicket] = useState(null);

    const [comments, setComments] = useState([]);

    useEffect(() => {

        fetchTicket();

        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchTicket = async () => {

        try {

            const response = await getTicketById(id);

            setTicket(response.data.ticket);

            const commentsResponse = await getTicketComments(id);

            setComments(commentsResponse.data.comments);

        } catch (error) {

            console.error(error);

        }
    };

    return (

        <div style={{ padding: "30px" }}>

            <Link to="/tickets">
                <button>Back to My Tickets</button>
            </Link>

            <h1>Ticket Detail</h1>

            {ticket && (

                <div className="card">

                    <p><b>Ticket ID:</b> {ticket.ticket_id}</p>

                    <p><b>User ID:</b> {ticket.user_id}</p>

                    <p><b>Title:</b> {ticket.title}</p>

                    <p><b>Description:</b> {ticket.description}</p>

                    <p><b>Category:</b> {ticket.category}</p>

                    <p><b>Priority:</b> {ticket.priority}</p>

                    <p><b>Status:</b> {ticket.status}</p>

                    <p><b>Assigned To:</b> {ticket.assigned_to || "Not Assigned"}</p>

            </div>

)}

            <br />

            <h3>Admin Comments</h3>

            {comments.length > 0 ? (

                comments.map((comment) => (

                    <p key={comment.comment_id}>
                        <b>{comment.user_name}:</b> {comment.message}
                    </p>

                ))

            ) : (

                <p>No comments yet.</p>

            )}

        </div>
    );
}

export default TicketDetail;