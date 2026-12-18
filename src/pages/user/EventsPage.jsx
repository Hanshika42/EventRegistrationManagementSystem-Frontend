import { useEffect, useState } from "react";
import { Search, RefreshCw, CalendarDays } from "lucide-react";
import api from "../../api/axios";
import EventCard from "../../components/common/EventCard";

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [registeringId, setRegisteringId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchEvents = async () => {
        setLoading(true);
        setError("");
        try {
            const response = await api.get("/api/events");
            setEvents(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || "Unable to load events.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => fetchEvents());
        // Initial load only; refresh is user-triggered.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleRegister = async (eventId) => {
        setRegisteringId(eventId);
        setError("");
        setMessage("");
        try {
            await api.post("/api/registrations", { eventId });
            setMessage("You have successfully registered for this event.");
            await fetchEvents();
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || "Registration failed.");
        } finally {
            setRegisteringId(null);
        }
    };

    const filteredEvents = events.filter(event => {
        const q = search.toLowerCase();
        return event.title?.toLowerCase().includes(q)
            || event.location?.toLowerCase().includes(q)
            || event.description?.toLowerCase().includes(q);
    });

    return (
        <section className="content-section">
            <div className="section-heading">
                <div>
                    <span className="welcome-tag">DISCOVER</span>
                    <h2>Explore events</h2>
                    <p>Find your next experience and reserve your place.</p>
                </div>
                <button className="outline-button" onClick={fetchEvents}>
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            <div className="search-bar">
                <Search size={19} />
                <input type="search" placeholder="Search events or locations..."
                    value={search} onChange={e => setSearch(e.target.value)} />
            </div>

            {message && <div className="success-message">{message}</div>}
            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <div className="empty-state"><RefreshCw className="loading-icon" /><p>Loading events...</p></div>
            ) : filteredEvents.length === 0 ? (
                <div className="empty-state">
                    <CalendarDays size={35} />
                    <h3>No events found</h3>
                    <p>{search ? "Try another search." : "There are no events available right now."}</p>
                </div>
            ) : (
                <div className="event-grid">
                    {filteredEvents.map(event => (
                        <EventCard key={event.id} event={event}
                            onRegister={handleRegister} registering={registeringId === event.id} />
                    ))}
                </div>
            )}
        </section>
    );
}


