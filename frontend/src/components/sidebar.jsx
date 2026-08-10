import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <div className="list-group shadow">
            <Link
                to="/student-dashboard"
                className="list-group-item list-group-item-action"
            >
                Dashboard
            </Link>

            <Link
                to="/events"
                className="list-group-item list-group-item-action"
            >
                Events
            </Link>

            <Link
                to="/my-registrations"
                className="list-group-item list-group-item-action"
            >
                My Registrations
            </Link>

            <Link
                to="/attendance"
                className="list-group-item list-group-item-action"
            >
                Attendance
            </Link>

            <Link
                to="/profile"
                className="list-group-item list-group-item-action"
            >
                Profile
            </Link>
        </div>
    );
}

export default Sidebar;