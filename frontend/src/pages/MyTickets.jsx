import { useEffect, useState } from "react";
import { getMyTickets } from "../services/ticketService";
import { Link } from "react-router-dom";

function MyTickets() {
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        fetchTickets();
    }, []);

  const fetchTickets = async () => {
    try {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            alert("Please login first");
            return;
        }

        const response = await getMyTickets(user.user_id);

        setTickets(response.data.tickets);

    } catch (error) {
        console.log(error);
    }
};

    return (
        <div style={{ padding: "30px" }}>
            <Link to="/dashboard">
                <button>Back to Dashboard</button>
            </Link>

            <h1>My Tickets</h1>

            {tickets.map((ticket, index) => (
                <div
                    key={index}
                    className="card"
                >
                    <h3>{ticket[1]}</h3>
                    <p>Category: {ticket[2]}</p>
                    <p>Priority: {ticket[3]}</p>
                    <p>Status: {ticket[4]}</p>

                    <Link to={`/tickets/${ticket[0]}`}>
                        <button>View Details</button>
                    </Link>
                </div>
            ))}
        </div>
    );
}

export default MyTickets;