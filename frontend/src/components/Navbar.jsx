import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div style={{ padding: 10 }}>
            <Link to="/">Home</Link> |{" "}
            <Link to="/login">Login</Link> |{" "}
            <Link to="/register">Register</Link> |{" "}
            <Link to="/create">Create Listing</Link>
        </div>
    );
}