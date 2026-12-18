import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";

const pageTitles = {
    "/user/dashboard": "Dashboard",
    "/user/events": "Explore Events",
    "/user/registrations": "My Registrations",
    "/organizer/dashboard": "Organizer Dashboard",
    "/organizer/events": "Manage Events",
    "/organizer/events/create": "Create Event",
    "/organizer/registrations": "Manage Registrations"
};

export default function DashboardLayout({ role }) {
    const location = useLocation();
    const title = pageTitles[location.pathname] || "Event Management";

    return (
        <div className="app-layout">
            <Sidebar role={role} />
            <main className="main-area">
                <Topbar title={title} role={role} />
                <div className="page-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
