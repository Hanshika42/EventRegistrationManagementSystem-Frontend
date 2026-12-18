import { useEffect, useState } from "react";
import { CalendarDays, MapPin, ClipboardList, RefreshCw } from "lucide-react";
import api from "../../api/axios";

export default function MyRegistrationsPage() {
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchRegistrations = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await api.get("/api/registrations/my");
            setRegistrations(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || "Unable to load registrations.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => fetchRegistrations());
        // Initial load only; refresh is user-triggered.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const formatDate = value => {
        if (!value) return "Date unavailable";
        const date = new Date(value);
        return Number.isNaN(date.getTime())
            ? "Date unavailable"
            : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
    };

    return (
        <section className="content-section">
            <div className="section-heading">
                <div>
                    <span className="welcome-tag">YOUR ACTIVITY</span>
                    <h2>My registrations</h2>
                    <p>Keep track of the events you have registered for.</p>
                </div>
                <button className="outline-button" onClick={fetchRegistrations}>
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <div className="empty-state"><RefreshCw className="loading-icon" /><p>Loading registrations...</p></div>
            ) : registrations.length === 0 ? (
                <div className="empty-state">
                    <ClipboardList size={38} />
                    <h3>No registrations yet</h3>
                    <p>Events you register for will appear here.</p>
                </div>
            ) : (
                <div className="registration-list">
                    {registrations.map(item => (
                        <article className="registration-card" key={item.id}>
                            <div className="registration-icon"><CalendarDays size={23} /></div>
                            <div className="registration-details">
                                <h3>{item.eventTitle}</h3>
                                <p>Registration #{item.id}</p>
                                <div className="registration-meta">
                                    <span><MapPin size={15} />Event ID: {item.eventId}</span>
                                    <span>Registered: {formatDate(item.registeredAt)}</span>
                                </div>
                            </div>
                            <span className={`registration-status ${item.status?.toLowerCase()}`}>
                                {item.status}
                            </span>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}


