import { Link } from "react-router-dom";

function StudentDashboard() {
    return (
        <div className="container py-5">
            <h2 className="mb-4 text-primary">
                Student Dashboard
            </h2>

            <div className="row g-4">
                <div className="col-md-4">
                    <div className="card shadow border-0 p-4 text-center">
                        <h4>Upcoming Events</h4>
                        <h2 className="text-primary mt-3">5</h2>
                        <p>Available events</p>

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
                        <h4>My Registrations</h4>
                        <h2 className="text-success mt-3">3</h2>
                        <p>Registered events</p>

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
                        <h2 className="text-warning mt-3">2</h2>
                        <p>Events attended</p>

                        <Link
                            to="/attendance"
                            className="btn btn-warning"
                        >
                            View Attendance
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudentDashboard;