import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="container py-5">
            <div className="row align-items-center min-vh-75">
                <div className="col-lg-7">
                    <h1 className="display-4 fw-bold text-primary">
                        College Event Management System
                    </h1>

                    <p className="lead mt-4">
                        Manage college events, registrations and attendance
                        easily from one platform.
                    </p>

                    <div className="mt-4">
                        <Link
                            to="/events"
                            className="btn btn-primary btn-lg me-2"
                        >
                            Explore Events
                        </Link>

                        <Link
                            to="/login"
                            className="btn btn-outline-primary btn-lg"
                        >
                            Login
                        </Link>
                    </div>
                </div>

                <div className="col-lg-5 mt-5 mt-lg-0">
                    <div className="card shadow-lg border-0 p-4 text-center">
                        <h3 className="text-primary">
                            College Events
                        </h3>

                        <p className="text-muted mt-3">
                            Discover events, register and track attendance.
                        </p>

                        <div className="row mt-3">
                            <div className="col-4">
                                <h4>50+</h4>
                                <small>Events</small>
                            </div>

                            <div className="col-4">
                                <h4>500+</h4>
                                <small>Students</small>
                            </div>

                            <div className="col-4">
                                <h4>25+</h4>
                                <small>Organizers</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;