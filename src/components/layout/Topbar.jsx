import { Bell, Search } from "lucide-react";

export default function Topbar({ title, role }) {
    return (
        <header className="topbar">
            <div>
                <p className="topbar-eyebrow">EVENT MANAGEMENT</p>
                <h1>{title}</h1>
            </div>

            <div className="topbar-actions">
                <span className="role-indicator">{role}</span>
                <button className="icon-button" aria-label="Search">
                    <Search size={19} />
                </button>
                <button className="icon-button" aria-label="Notifications">
                    <Bell size={19} />
                </button>
            </div>
        </header>
    );
}
