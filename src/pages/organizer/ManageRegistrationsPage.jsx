import { useEffect, useState } from "react";
import { ClipboardList, RefreshCw, Search, Users } from "lucide-react";
import api from "../../api/axios";

export default function ManageRegistrationsPage() {
    const [registrations, setRegistrations] = useState([]);
    const [events, setEvents] = useState([]);
    const [selectedEvent, setSelectedEvent] = useState("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadEvents = async () => {
        try {
            const response = await api.get("/api/events");
            setEvents(Array.isArray(response.data) ? response.data : []);
        } catch {
            setEvents([]);
        }
    };

    const loadRegistrations = async (eventId = selectedEvent) => {
        setLoading(true);
        setError("");
        try {
            const endpoint = eventId === "all"
                ? "/api/registrations/all"
                : `/api/registrations/event/${eventId}`;

            const response = await api.get(endpoint);
            setRegistrations(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || "Unable to load registrations.");
            setRegistrations([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => {
            loadEvents();
            loadRegistrations("all");
        });
        // Initial load only; event selection and refresh trigger subsequent loads.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleEventChange = (event) => {
        const value = event.target.value;
        setSelectedEvent(value);
        loadRegistrations(value);
    };

    const filtered = registrations.filter(item => {
        const q = search.toLowerCase();
        return (
            item.userName?.toLowerCase().includes(q) ||
            item.userEmail?.toLowerCase().includes(q) ||
            item.eventTitle?.toLowerCase().includes(q) ||
            String(item.id).includes(q)
        );
    });

    const confirmed = registrations.filter(item => item.status === "CONFIRMED").length;

    return (
        <section className="content-section">
            <div className="section-heading">
                <div>
                    <span className="welcome-tag">ATTENDEE MANAGEMENT</span>
                    <h2>Manage registrations</h2>
                    <p>Review registrations across your events.</p>
                </div>
                <button className="outline-button" onClick={() => loadRegistrations()}>
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            <div className="stats-grid registration-stats">
                <article className="stat-card">
                    <div className="stat-icon purple"><ClipboardList size={22} /></div>
                    <div><span>Registrations shown</span><strong>{loading ? "—" : registrations.length}</strong></div>
                </article>
                <article className="stat-card">
                    <div className="stat-icon green"><Users size={22} /></div>
                    <div><span>Confirmed</span><strong>{loading ? "—" : confirmed}</strong></div>
                </article>
                <article className="stat-card">
                    <div className="stat-icon blue"><ClipboardList size={22} /></div>
                    <div><span>Other statuses</span><strong>{loading ? "—" : registrations.length - confirmed}</strong></div>
                </article>
            </div>

            <div className="registration-filters">
                <div className="search-bar">
                    <Search size={18} />
                    <input value={search} onChange={e => setSearch(e.target.value)}
                        placeholder="Search attendee, email or event..." />
                </div>
                <select value={selectedEvent} onChange={handleEventChange}>
                    <option value="all">All events</option>
                    {events.map(event => (
                        <option key={event.id} value={event.id}>{event.title}</option>
                    ))}
                </select>
            </div>

            {error && <div className="auth-error">{error}</div>}

            {loading ? (
                <div className="empty-state"><RefreshCw className="loading-icon" /><p>Loading registrations...</p></div>
            ) : filtered.length === 0 ? (
                <div className="empty-state">
                    <ClipboardList size={36} />
                    <h3>No registrations found</h3>
                    <p>Try another event or search term.</p>
                </div>
            ) : (
                <div className="registration-table-wrap">
                    <table className="registration-table">
                        <thead>
                            <tr>
                                <th>Attendee</th>
                                <th>Event</th>
                                <th>Registration ID</th>
                                <th>Registered on</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(item => (
                                <tr key={item.id}>
                                    <td>
                                        <strong>{item.userName || "Unknown user"}</strong>
                                        <small>{item.userEmail || "No email"}</small>
                                    </td>
                                    <td>{item.eventTitle || `Event #${item.eventId}`}</td>
                                    <td>#{item.id}</td>
                                    <td>{item.registeredAt ? new Date(item.registeredAt).toLocaleString() : "—"}</td>
                                    <td>
                                        <span className={`registration-status ${item.status?.toLowerCase()}`}>
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}

