export default function Topbar({ title, role }) {
    return (
        <header className="topbar">
            <div>
                <p className="topbar-eyebrow">EVENT MANAGEMENT</p>
                <h1>{title}</h1>
            </div>

            <div className="topbar-actions">
                <span className="role-indicator">{role}</span>
            </div>
        </header>
    );
}
