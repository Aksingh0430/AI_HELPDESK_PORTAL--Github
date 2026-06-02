import { useState } from "react";
import { createTicket } from "../services/ticketService";
import { Link } from "react-router-dom";

function CreateTicket() {
    const [formData, setFormData] = useState({
        user_id: "",
        title: "",
        description: "",
        category: "",
        priority: "Medium"
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const user = JSON.parse(localStorage.getItem("user"));

            const ticketData = {
            ...formData,
            user_id: user.user_id
            };
            const response = await createTicket(ticketData);
            alert(response.data.message);
        } catch (error) {
            console.log(error);
            alert("Ticket creation failed");
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <Link to="/dashboard">
                <button>Back to Dashboard</button>
            </Link>

            <br /><br />
            <h1>Create Ticket</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    placeholder="Ticket Title"
                    onChange={handleChange}
                />

                <br /><br />

                <textarea
                    name="description"
                    placeholder="Ticket Description"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    onChange={handleChange}
                />

                <br /><br />

                <select name="priority" onChange={handleChange}>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <br /><br />

                <button type="submit">Create Ticket</button>
            </form>
        </div>
    );
}

export default CreateTicket;