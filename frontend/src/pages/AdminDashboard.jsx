import { Link } from "react-router-dom";

function AdminDashboard() {
    return (
        <div className="container py-5">
            <h2 className="mb-4 text-primary">
                Admin Dashboard
            </h2>

            <div className="row g-4">
                <div className="col-md-3">
                    <div className="card shadow border-0 p-4 text-center">
                        <h5>Total Users</h5>
                        <h2 className="text-primary">500</h2>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow border-0 p-4 text-center">
                        <h5>Total Events</h5>
                        <h2 className="text-success">50</h2>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow border-0 p-4 text-center">
                        <h5>Organizers</h5>
                        <h2 className="text-warning">25</h2>
                    </div>
                </div>

                <div className="col-md-3">
                    <div className="card shadow border-0 p-4 text-center">
                        <h5>Registrations</h5>
                        <h2 className="text-danger">850</h2>
                    </div>
                </div>
            </div>

            <div className="card shadow border-0 mt-4 p-4">
                <h4>Admin Controls</h4>

                <div className="mt-3">
                    <Link
                        to="/events"
                        className="btn btn-primary me-2"
                    >
                        Manage Events
                    </Link>

                    <Link
                        to="/attendance"
                        className="btn btn-outline-primary"
                    >
                        Attendance
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;