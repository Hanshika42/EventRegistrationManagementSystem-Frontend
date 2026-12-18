import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays, ClipboardList, Users, PlusCircle,
    ArrowRight, RefreshCw
} from "lucide-react";
import api from "../../api/axios";

export default function OrganizerDashboard() {
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadDashboard = async () => {
        setLoading(true);
        setError("");
        try {
            const [eventResponse, registrationResponse] = await Promise.all([
                api.get("/api/events"),
                api.get("/api/registrations/all")
            ]);
            setEvents(Array.isArray(eventResponse.data) ? eventResponse.data : []);
            setRegistrations(Array.isArray(registrationResponse.data) ? registrationResponse.data : []);
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || "Unable to load organizer dashboard.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => loadDashboard());
        // Initial load only; refresh is user-triggered.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const upcomingEvents = events.filter(event => {
        const date = new Date(event.eventDate);
        return !Number.isNaN(date.getTime()) && date > new Date();
    });

    const confirmed = registrations.filter(item => item.status === "CONFIRMED").length;

    return (
        <section className="content-section">
            <div className="dashboard-welcome organizer-welcome">
                <div>
                    <span className="welcome-tag">ORGANIZER WORKSPACE</span>
                    <h2>Manage your events</h2>
                    <p>Create events, monitor registrations, and keep everything organized.</p>
                    <Link to="/organizer/events/create" className="primary-button organizer-create-link">
                        <PlusCircle size={17} /> Create an event
                    </Link>
                </div>
                <div className="dashboard-welcome-icon"><CalendarDays size={45} /></div>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <div className="stats-grid">
                <article className="stat-card">
                    <div className="stat-icon purple"><CalendarDays size={22} /></div>
                    <div><span>Total events</span><strong>{loading ? "—" : events.length}</strong></div>
                </article>
                <article className="stat-card">
                    <div className="stat-icon blue"><ClipboardList size={22} /></div>
                    <div><span>Total registrations</span><strong>{loading ? "—" : registrations.length}</strong></div>
                </article>
                <article className="stat-card">
                    <div className="stat-icon green"><Users size={22} /></div>
                    <div><span>Confirmed registrations</span><strong>{loading ? "—" : confirmed}</strong></div>
                </article>
            </div>

            <div className="section-heading dashboard-section-heading">
                <div>
                    <span className="welcome-tag">OVERVIEW</span>
                    <h2>Upcoming events</h2>
                    <p>{loading ? "Loading..." : `${upcomingEvents.length} upcoming event(s)`}</p>
                </div>
                <button className="outline-button" onClick={loadDashboard}>
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            {loading ? (
                <div className="empty-state"><RefreshCw className="loading-icon" /><p>Loading dashboard...</p></div>
            ) : upcomingEvents.length === 0 ? (
                <div className="empty-state">
                    <CalendarDays size={35} />
                    <h3>No upcoming events</h3>
                    <p>Create your first event to get started.</p>
                </div>
            ) : (
                <div className="organizer-event-list">
                    {upcomingEvents.slice(0, 5).map(event => (
                        <article className="organizer-event-row" key={event.id}>
                            <div className="registration-icon"><CalendarDays size={22} /></div>
                            <div className="organizer-event-info">
                                <h3>{event.title}</h3>
                                <p>{event.location} · {new Date(event.eventDate).toLocaleString()}</p>
                            </div>
                            <div className="organizer-event-count">
                                <strong>{event.registeredCount ?? 0}/{event.maxCapacity}</strong>
                                <span>Registrations</span>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <div className="organizer-quick-links">
                <Link to="/organizer/events" className="quick-link-card">
                    <CalendarDays size={22} />
                    <span><strong>Manage events</strong><small>Create, update and delete events</small></span>
                    <ArrowRight size={18} />
                </Link>
                <Link to="/organizer/registrations" className="quick-link-card">
                    <ClipboardList size={22} />
                    <span><strong>Manage registrations</strong><small>Review attendee registrations</small></span>
                    <ArrowRight size={18} />
                </Link>
            </div>
        </section>
    );
}


