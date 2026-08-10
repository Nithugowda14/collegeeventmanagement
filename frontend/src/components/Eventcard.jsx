import { Link } from "react-router-dom";

function EventCard({ event }) {
    return (
        <div className="card shadow border-0 h-100">
            <div className="card-body">
                <h4 className="text-primary">
                    {event.title}
                </h4>

                <p>
                    <strong>Date:</strong> {event.date}
                </p>

                <p>
                    <strong>Location:</strong> {event.location}
                </p>

                <Link
                    to={`/events/${event.id}`}
                    className="btn btn-primary"
                >
                    View Details
                </Link>
            </div>
        </div>
    );
}

export default EventCard;