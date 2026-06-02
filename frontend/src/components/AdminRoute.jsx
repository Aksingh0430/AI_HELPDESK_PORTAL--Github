import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/" />;
    }

    if (user.role !== "admin") {
        return <h1 style={{ padding: "30px" }}>Access Denied</h1>;
    }

    return children;
}

export default AdminRoute;