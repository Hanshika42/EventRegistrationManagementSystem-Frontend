import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import SignupPage from "./pages/auth/SignupPage";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/common/ProtectedRoute";

import UserDashboard from "./pages/user/UserDashboard";
import EventsPage from "./pages/user/EventsPage";
import MyRegistrationsPage from "./pages/user/MyRegistrationsPage";

import OrganizerDashboard from "./pages/organizer/OrganizerDashboard";
import ManageEventsPage from "./pages/organizer/ManageEventsPage";
import ManageRegistrationsPage from "./pages/organizer/ManageRegistrationsPage";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                <Route element={<ProtectedRoute allowedRole="USER" />}>
                    <Route path="/user" element={<DashboardLayout role="USER" />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<UserDashboard />} />
                        <Route path="events" element={<EventsPage />} />
                        <Route path="registrations" element={<MyRegistrationsPage />} />
                    </Route>
                </Route>

                <Route element={<ProtectedRoute allowedRole="ORGANIZER" />}>
                    <Route path="/organizer" element={<DashboardLayout role="ORGANIZER" />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<OrganizerDashboard />} />
                        <Route path="events" element={<ManageEventsPage />} />
                        <Route path="events/create" element={<ManageEventsPage />} />
                        <Route path="registrations" element={<ManageRegistrationsPage />} />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}
