import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
    CalendarDays, Plus, Pencil, Trash2, RefreshCw,
    X, MapPin, Users
} from "lucide-react";
import api from "../../api/axios";

const emptyForm = {
    title: "",
    description: "",
    location: "",
    eventDate: "",
    maxCapacity: "50"
};

export default function ManageEventsPage() {
    const navigate = useNavigate();
    const location = useLocation();

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [showForm, setShowForm] = useState(location.pathname.endsWith("/create"));
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchEvents = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await api.get("/api/events");
            setEvents(Array.isArray(response.data) ? response.data : []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to load events."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        Promise.resolve().then(() => fetchEvents());
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const openCreate = () => {
        setEditingId(null);
        setForm(emptyForm);
        setError("");
        setMessage("");
        setShowForm(true);

        if (!location.pathname.endsWith("/create")) {
            navigate("/organizer/events/create");
        }

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const openEdit = (event) => {
        setEditingId(event.id);

        setForm({
            title: event.title || "",
            description: event.description || "",
            location: event.location || "",
            eventDate: event.eventDate
                ? String(event.eventDate).slice(0, 16)
                : "",
            maxCapacity: String(event.maxCapacity ?? 50)
        });

        setError("");
        setMessage("");
        setShowForm(true);

        // Stay on the current Manage Events route.
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const closeForm = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);

        if (location.pathname.endsWith("/create")) {
            navigate("/organizer/events");
        }
    };

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setMessage("");

        if (!form.title.trim() || !form.location.trim() || !form.eventDate) {
            setError("Please complete the event title, location and date.");
            return;
        }

        if (new Date(form.eventDate) <= new Date()) {
            setError("The event date must be in the future.");
            return;
        }

        if (
            !Number.isInteger(Number(form.maxCapacity)) ||
            Number(form.maxCapacity) < 1
        ) {
            setError("Maximum capacity must be a whole number greater than zero.");
            return;
        }

        const payload = {
            title: form.title.trim(),
            description: form.description.trim(),
            location: form.location.trim(),
            eventDate: `${form.eventDate}:00`,
            maxCapacity: Number(form.maxCapacity)
        };

        setSaving(true);

        try {
            if (editingId !== null) {
                await api.put(`/api/events/${editingId}`, payload);
                setMessage("Event updated successfully.");
            } else {
                await api.post("/api/events", payload);
                setMessage("Event created successfully.");
            }

            setShowForm(false);
            setEditingId(null);
            setForm(emptyForm);

            if (location.pathname.endsWith("/create")) {
                navigate("/organizer/events");
            }

            await fetchEvents();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to save event."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (event) => {
        const confirmed = window.confirm(
            `Delete "${event.title}"? This action cannot be undone.`
        );

        if (!confirmed) return;

        setDeletingId(event.id);
        setError("");
        setMessage("");

        try {
            await api.delete(`/api/events/${event.id}`);
            setMessage("Event deleted successfully.");
            await fetchEvents();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to delete event. Events with registrations may not be deleted."
            );
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section className="content-section">
            <div className="section-heading">
                <div>
                    <span className="welcome-tag">ORGANIZER TOOLS</span>
                    <h2>Manage events</h2>
                    <p>Create and maintain your events.</p>
                </div>

                <button type="button" className="primary-button" onClick={openCreate}>
                    <Plus size={17} /> Create event
                </button>
            </div>

            {message && <div className="success-message">{message}</div>}
            {error && <div className="auth-error">{error}</div>}

            {showForm && (
                <div className="event-form-panel">
                    <div className="event-form-heading">
                        <div>
                            <span className="welcome-tag">
                                {editingId !== null ? "UPDATE EVENT" : "NEW EVENT"}
                            </span>

                            <h3>
                                {editingId !== null ? "Edit event" : "Create an event"}
                            </h3>
                        </div>

                        <button
                            type="button"
                            className="icon-button"
                            onClick={closeForm}
                            aria-label="Close form"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <form className="event-form" onSubmit={handleSubmit}>
                        <label>
                            Event title *
                            <input
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="Enter event title"
                                maxLength={150}
                                required
                            />
                        </label>

                        <label>
                            Description
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                placeholder="Describe your event"
                                rows={4}
                            />
                        </label>

                        <div className="event-form-grid">
                            <label>
                                Location *
                                <input
                                    name="location"
                                    value={form.location}
                                    onChange={handleChange}
                                    placeholder="Event venue"
                                    required
                                />
                            </label>

                            <label>
                                Event date and time *
                                <input
                                    type="datetime-local"
                                    name="eventDate"
                                    value={form.eventDate}
                                    onChange={handleChange}
                                    required
                                />
                            </label>

                            <label>
                                Maximum capacity *
                                <input
                                    type="number"
                                    name="maxCapacity"
                                    min="1"
                                    step="1"
                                    value={form.maxCapacity}
                                    onChange={handleChange}
                                    required
                                />
                            </label>
                        </div>

                        <div className="event-form-actions">
                            <button
                                type="button"
                                className="outline-button"
                                onClick={closeForm}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="primary-button"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId !== null
                                        ? "Save changes"
                                        : "Create event"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="section-heading organizer-list-heading">
                <div>
                    <h3>Your events</h3>
                    <p>{events.length} event(s) found</p>
                </div>

                <button
                    type="button"
                    className="outline-button"
                    onClick={fetchEvents}
                >
                    <RefreshCw size={16} /> Refresh
                </button>
            </div>

            {loading ? (
                <div className="empty-state">
                    <RefreshCw className="loading-icon" />
                    <p>Loading events...</p>
                </div>
            ) : events.length === 0 ? (
                <div className="empty-state">
                    <CalendarDays size={36} />
                    <h3>No events created yet</h3>
                    <p>Create your first event to start accepting registrations.</p>

                    <button
                        type="button"
                        className="primary-button"
                        onClick={openCreate}
                    >
                        <Plus size={16} /> Create event
                    </button>
                </div>
            ) : (
                <div className="organizer-event-list">
                    {events.map(event => (
                        <article className="organizer-event-row" key={event.id}>
                            <div className="registration-icon">
                                <CalendarDays size={22} />
                            </div>

                            <div className="organizer-event-info">
                                <h3>{event.title}</h3>
                                <p>
                                    <MapPin size={14} /> {event.location}
                                </p>
                                <p>
                                    <CalendarDays size={14} />{" "}
                                    {new Date(event.eventDate).toLocaleString()}
                                </p>
                            </div>

                            <div className="organizer-event-count">
                                <strong>
                                    {event.registeredCount ?? 0}/{event.maxCapacity}
                                </strong>
                                <span>
                                    <Users size={13} /> Registered
                                </span>
                                <span>
                                    {event.remainingCapacity ?? 0} seats left
                                </span>
                            </div>

                            <div className="organizer-row-actions">
                                <button
                                    type="button"
                                    className="icon-button edit"
                                    onClick={() => openEdit(event)}
                                    title="Edit event"
                                >
                                    <Pencil size={17} />
                                </button>

                                <button
                                    type="button"
                                    className="icon-button delete"
                                    onClick={() => handleDelete(event)}
                                    disabled={deletingId === event.id}
                                    title="Delete event"
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}