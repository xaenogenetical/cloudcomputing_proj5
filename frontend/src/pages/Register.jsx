import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5001";

export default function Register() {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [uname, setUsername] = useState("");
    const navigate = useNavigate();

    const register = async () => {
        try {
            await axios.post(`${API}/auth/register`, {
                uname,
                email,
                pass
            });

            alert("Account created");

            navigate("/login");
        } catch (err) {
            console.error(err);
            alert("Registration failed");
        }
    };

    return (
        <div>
            <h1>Register</h1>

            <input 
                placeholder="Username"
                value={uname}
                onChange={(e) => setUsername(e.target.value)}
            />

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                placeholder="Password"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
            />

            <button onClick={register}>
                Register
            </button>
        </div>
    );
}