import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container">
                <Link
                    to="/"
                    className="navbar-brand fw-bold"
                >
                    College Events
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarNav"
                >
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link
                                to="/"
                                className="nav-link"
                            >
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/events"
                                className="nav-link"
                            >
                                Events
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/login"
                                className="nav-link"
                            >
                                Login
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/register"
                                className="nav-link"
                            >
                                Register
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/student-dashboard"
                                className="nav-link"
                            >
                                Student
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/organizer-dashboard"
                                className="nav-link"
                            >
                                Organizer
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link
                                to="/admin-dashboard"
                                className="nav-link"
                            >
                                Admin
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;