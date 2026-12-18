import { NavLink, useNavigate } from "react-router-dom";
import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    PlusCircle,
    Users,
    Ticket,
    LogOut
} from "lucide-react";
import { useAuth } from "../../context/useAuth";

const userLinks = [
    { label: "Dashboard", path: "/user/dashboard", icon: LayoutDashboard },
    { label: "Browse Events", path: "/user/events", icon: CalendarDays },
    { label: "My Registrations", path: "/user/registrations", icon: ClipboardList }
];

const organizerLinks = [
    { label: "Dashboard", path: "/organizer/dashboard", icon: LayoutDashboard },
    { label: "Manage Events", path: "/organizer/events", icon: CalendarDays },
    { label: "Create Event", path: "/organizer/events/create", icon: PlusCircle },
    { label: "Registrations", path: "/organizer/registrations", icon: Users }
];

export default function Sidebar({ role = "USER" }) {
    const links = role === "ORGANIZER" ? organizerLinks : userLinks;
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon"><Ticket size={23} /></div>
                <span>EventSphere</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">WORKSPACE</p>
                <nav className="sidebar-nav">
                    {links.map(({ label, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end
                            className={({ isActive }) =>
                                `sidebar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={19} />
                            <span>{label}</span>
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="sidebar-bottom">
                <div className="profile-card">
                    <div className="avatar">
                        {(user?.name || role).charAt(0).toUpperCase()}
                    </div>
                    <div className="profile-info">
                        <strong>{user?.name || "Account"}</strong>
                        <span>{user?.role || role}</span>
                    </div>
                </div>

                <button className="logout-button" onClick={handleLogout}>
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}


