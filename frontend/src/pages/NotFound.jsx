import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="container text-center py-5">
            <h1 className="display-1 text-danger">
                404
            </h1>

            <h2>Page Not Found</h2>

            <p className="text-muted">
                The page you are looking for does not exist.
            </p>

            <Link
                to="/"
                className="btn btn-primary"
            >
                Back to Home
            </Link>
        </div>
    );
}

export default NotFound;