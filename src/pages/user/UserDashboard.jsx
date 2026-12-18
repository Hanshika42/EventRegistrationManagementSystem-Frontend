import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, ClipboardList, Ticket, ArrowRight, RefreshCw } from "lucide-react";
import { useAuth } from "../../context/useAuth";
import api from "../../api/axios";
import EventCard from "../../components/common/EventCard";

export default function UserDashboard() {
    const { user } = useAuth();
    const [events, setEvents] = useState([]);
    const [registrations, setRegistrations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const load = async () => {
            try {
                const [eventResponse, registrationResponse] = await Promise.all([
                    api.get("/api/events"),
                    api.get("/api/registrations/my")
                ]);
                setEvents(Array.isArray(eventResponse.data) ? eventResponse.data : []);
                setRegistrations(Array.isArray(registrationResponse.data) ? registrationResponse.data : []);
            } catch (err) {
                setError(err.response?.data?.message || "Unable to load dashboard information.");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const upcoming = events.filter(event => {
        const date = new Date(event.eventDate);
        return !Number.isNaN(date.getTime()) && date > new Date();
    }).slice(0, 3);

    const confirmed = registrations.filter(item => item.status === "CONFIRMED").length;

    return (
        <section className="content-section">
            <div className="dashboard-welcome">
                <div>
                    <span className="welcome-tag">YOUR EVENTSPACE</span>
                    <h2>Welcome back, {user?.name?.split(" ")[0] || "there"}!</h2>
                    <p>Discover events, make plans, and keep track of your registrations.</p>
                </div>
                <div className="dashboard-welcome-icon"><Ticket size={45} /></div>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <div className="stats-grid">
                <article className="stat-card">
                    <div className="stat-icon purple"><CalendarDays size={22} /></div>
                    <div><span>Available events</span><strong>{loading ? "—" : events.length}</strong></div>
                </article>
                <article className="stat-card">
                    <div className="stat-icon blue"><ClipboardList size={22} /></div>
                    <div><span>My registrations</span><strong>{loading ? "—" : registrations.length}</strong></div>
                </article>
                <article className="stat-card">
                    <div className="stat-icon green"><Ticket size={22} /></div>
                    <div><span>Confirmed registrations</span><strong>{loading ? "—" : confirmed}</strong></div>
                </article>
            </div>

            <div className="section-heading dashboard-section-heading">
                <div><span className="welcome-tag">UPCOMING</span><h2>Discover your next event</h2></div>
                <Link to="/user/events" className="text-link">View all <ArrowRight size={16} /></Link>
            </div>

            {loading ? (
                <div className="empty-state"><RefreshCw className="loading-icon" /><p>Loading dashboard...</p></div>
            ) : upcoming.length === 0 ? (
                <div className="empty-state"><CalendarDays size={35} /><h3>No upcoming events</h3><p>Check back later for new events.</p></div>
            ) : (
                <div className="event-grid">
                    {upcoming.map(event => <EventCard key={event.id} event={event} showRegister={false} />)}
                </div>
            )}
        </section>
    );
}


