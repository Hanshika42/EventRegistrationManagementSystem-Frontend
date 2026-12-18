import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Ticket, LogIn } from "lucide-react";
import { useAuth } from "../../context/useAuth";

export default function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await login(form);

            navigate(
                data.role === "ORGANIZER"
                    ? "/organizer/dashboard"
                    : "/user/dashboard"
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Login failed. Please check your email and password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">
                <Link to="/" className="auth-brand">
                    <span className="brand-icon"><Ticket size={22} /></span>
                    EventSphere
                </Link>

                <div className="auth-heading">
                    <span className="welcome-tag">WELCOME BACK</span>
                    <h1>Sign in to your account</h1>
                    <p>Continue discovering and managing events.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={form.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                        required
                    />

                    {error && <p className="auth-error">{error}</p>}

                    <button className="primary-button auth-submit" disabled={loading}>
                        <LogIn size={18} />
                        {loading ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Create one</Link>
                </p>

                <Link to="/" className="back-link">← Back to home</Link>
            </div>
        </div>
    );
}


