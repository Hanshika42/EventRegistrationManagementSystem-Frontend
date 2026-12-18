import { CalendarDays, MapPin, Users, ArrowRight } from "lucide-react";

export default function EventCard({ event, onRegister, registering = false, showRegister = true }) {
    const date = new Date(event.eventDate);
    const formattedDate = Number.isNaN(date.getTime())
        ? "Date unavailable"
        : date.toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

    return (
        <article className="event-card">
            <div className="event-card-top">
                <span className={`event-status ${event.registrationOpen ? "open" : "closed"}`}>
                    {event.registrationOpen ? "Registration open" : "Fully booked"}
                </span>
                <span className="event-id">#{event.id}</span>
            </div>
            <h3>{event.title}</h3>
            <p className="event-description">{event.description || "No description provided."}</p>
            <div className="event-meta">
                <span><CalendarDays size={16} />{formattedDate}</span>
                <span><MapPin size={16} />{event.location}</span>
                <span><Users size={16} />{event.registeredCount ?? 0}/{event.maxCapacity} registered</span>
            </div>
            <div className="event-card-footer">
                <div>
                    <strong>{event.remainingCapacity ?? 0}</strong>
                    <span> seats remaining</span>
                </div>
                {showRegister && (
                    <button
                        className="primary-button event-register-button"
                        onClick={() => onRegister(event.id)}
                        disabled={!event.registrationOpen || registering}
                    >
                        {registering ? "Registering..." : "Register"}
                        {!registering && <ArrowRight size={16} />}
                    </button>
                )}
            </div>
        </article>
    );
}
