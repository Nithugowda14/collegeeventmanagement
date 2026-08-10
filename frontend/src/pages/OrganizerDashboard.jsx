import { Link } from "react-router-dom";

function OrganizerDashboard() {
    return (
        <div className="container py-5">
            <h2 className="mb-4 text-primary">
                Organizer Dashboard
            </h2>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card shadow border-0 p-4 text-center">
                        <h4>My Events</h4>
                        <h2 className="text-primary mt-3">8</h2>
                        <p>Created events</p>

                        <Link
                            to="/events"
                            className="btn btn-primary"
                        >
                            View Events
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow border-0 p-4 text-center">
                        <h4>Registrations</h4>
                        <h2 className="text-success mt-3">120</h2>
                        <p>Total registrations</p>

                        <Link
                            to="/my-registrations"
                            className="btn btn-success"
                        >
                            View Registrations
                        </Link>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow border-0 p-4 text-center">
                        <h4>Attendance</h4>
                        <h2 className="text-warning mt-3">95</h2>
                        <p>Total attendees</p>

                        <Link
                            to="/attendance"
                            className="btn btn-warning"
                        >
                            View Attendance
                        </Link>
                    </div>
                </div>
            </div>

            <div className="card shadow border-0 mt-4 p-4">
                <h4>Organizer Actions</h4>

                <Link
                    to="/create-event"
                    className="btn btn-primary mt-3"
                >
                    Create Event
                </Link>
            </div>
        </div>
    );
}

export default OrganizerDashboard;