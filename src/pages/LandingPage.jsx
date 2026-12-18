import { Link } from "react-router-dom";
import { CalendarDays, ArrowRight, Users, Ticket } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="landing-page">
            <nav className="landing-nav">
                <div className="brand">
                    <div className="brand-icon"><Ticket size={23} /></div>
                    EventSphere
                </div>

                <div className="landing-nav-links">
                    <Link to="/login">Login</Link>
                    <Link to="/signup" className="primary-button">Get Started</Link>
                </div>
            </nav>

            <section className="hero">
                <div className="hero-content">
                    <span className="hero-tag">
                        <CalendarDays size={16} />
                        YOUR EVENTS, ORGANIZED
                    </span>

                    <h1>
                        Discover events.
                        <br />
                        <span>Make memories.</span>
                    </h1>

                    <p>
                        Find exciting events, reserve your place, and manage
                        registrations in one simple platform.
                    </p>

                    <div className="hero-actions">
                        <Link to="/signup" className="primary-button">
                            Explore the platform <ArrowRight size={18} />
                        </Link>
                        <Link to="/login" className="secondary-button">
                            Sign in
                        </Link>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="visual-card visual-card-main">
                        <div className="visual-icon">
                            <CalendarDays size={32} />
                        </div>
                        <h3>Discover something new.</h3>
                        <p>Your next experience starts here.</p>
                    </div>

                    <div className="visual-card visual-card-small">
                        <Users size={21} />
                        <div>
                            <strong>One platform</strong>
                            <p>For attendees and organizers</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
