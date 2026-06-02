import { Link, useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <div>
    <div className="navbar">
        <div className="nav-title">AI Helpdesk Portal</div>
    </div>

    <div className="page">
            <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "22px" }}>
                    👤
                </span>

                <b> {user?.name}</b>

                <br />

                <span>
                    Role: {user?.role}
                </span>

                <br /><br />

                <button onClick={logout}>
                    Logout
                </button>
            </div>

            <h1>
                {user?.role === "admin" ? "Admin Dashboard" : "Employee Dashboard"}
            </h1>

            <p>Welcome to AI Helpdesk Portal</p>

            <Link to="/tickets/new">
                <button>Create New Ticket</button>
            </Link>

            <br /><br />

            <Link to="/tickets">
                <button>View My Tickets</button>
            </Link>

            <br /><br />

            <Link to="/chat">
                <button>Open Chatbot</button>
            </Link>

            <br /><br />

            {user?.role === "admin" && (
                <Link to="/admin">
                    <button>Admin Dashboard</button>
                </Link>
            )}
        </div>
        </div>
    );
}

export default Dashboard;