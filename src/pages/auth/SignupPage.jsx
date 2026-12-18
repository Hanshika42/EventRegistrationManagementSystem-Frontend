import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Ticket, UserPlus } from "lucide-react";
import { useAuth } from "../../context/useAuth";

export default function SignupPage() {
    const { signup } = useAuth();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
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

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            await signup(form);
            navigate("/user/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Account creation failed. Please check your details."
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
                    <span className="welcome-tag">JOIN EVENTSPHERE</span>
                    <h1>Create your account</h1>
                    <p>Sign up to discover events and reserve your place.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label htmlFor="name">Full name</label>
                    <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={100}
                        autoComplete="name"
                        required
                    />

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
                        placeholder="At least 8 characters"
                        value={form.password}
                        onChange={handleChange}
                        minLength={8}
                        maxLength={100}
                        autoComplete="new-password"
                        required
                    />

                    {error && <p className="auth-error">{error}</p>}

                    <button className="primary-button auth-submit" disabled={loading}>
                        <UserPlus size={18} />
                        {loading ? "Creating account..." : "Create account"}
                    </button>
                </form>

                <p className="auth-footer">
                    Already registered? <Link to="/login">Sign in</Link>
                </p>

                <p className="auth-note">
                    New accounts are registered with the USER role.
                </p>

                <Link to="/" className="back-link">← Back to home</Link>
            </div>
        </div>
    );
}


