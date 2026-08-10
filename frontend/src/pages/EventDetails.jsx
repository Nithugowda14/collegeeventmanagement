import { Link, useParams } from "react-router-dom";

function EventDetails() {
    const { id } = useParams();

    return (
        <div className="container py-5">
            <div className="card shadow border-0 p-4">
                <h2 className="text-primary">
                    Event Details
                </h2>

                <h3 className="mt-3">
                    Tech Fest 2026
                </h3>

                <p>
                    <strong>Event ID:</strong> {id}
                </p>

                <p>
                    <strong>Date:</strong> August 15, 2026
                </p>

                <p>
                    <strong>Time:</strong> 10:00 AM - 4:00 PM
                </p>

                <p>
                    <strong>Location:</strong> Main Auditorium
                </p>

                <p>
                    Join us for technology events, coding competitions
                    and exciting activities.
                </p>

                <button className="btn btn-primary me-2">
                    Register for Event
                </button>

                <Link
                    to="/events"
                    className="btn btn-outline-secondary"
                >
                    Back to Events
                </Link>
            </div>
        </div>
    );
}

export default EventDetails;