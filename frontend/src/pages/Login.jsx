import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Login Successful");
                localStorage.setItem("token", response.data.token);
                navigate("/dashboard");
            }
            else {
                alert(data.message || "Login Failed");
            }

        }
        catch (error) {
            console.log(error);
            alert("Backend Connection Failed");
        }
    };

    return(
        <div className="container">
            <form className="form" onSubmit={handleLogin}>
                <input type="email" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Enter your Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
                <p>
                    New User?<Link to="/">Register</Link>
                </p>
            </form>
        </div>
    )
}
export default Login;