import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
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
            const response = await loginUser(formData);

            if (response.data.message === "Login successful") {
                localStorage.setItem("user", JSON.stringify(response.data));

                alert("Login successful");

                navigate("/dashboard");
            } else {
                alert("Invalid email or password");
            }

        } catch (error) {
            console.log(error);
            alert("Login Failed");
        }
    };

    return (
        <div className="page">
            <div className="card">
            <h1>Login Page</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    onChange={handleChange}
                />

                <br /><br />

                <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter Password"
                    onChange={handleChange}
                />

                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? "Hide" : "Show"}
                </button>

                <br /><br />

                <button type="submit">Login</button>

                <br /><br />

                <Link to="/register">
                    Register Here
                </Link>
            </form>
        </div>
        </div>
    );
}

export default Login;