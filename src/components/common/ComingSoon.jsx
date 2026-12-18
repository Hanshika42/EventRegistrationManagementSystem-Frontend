export default function ComingSoon({ title, description }) {
    return (
        <section className="welcome-card">
            <span className="welcome-tag">EVENTSPHERE</span>
            <h2>{title}</h2>
            <p>{description || "This section is under development."}</p>
        </section>
    );
}
