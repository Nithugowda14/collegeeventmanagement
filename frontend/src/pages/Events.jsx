import { Link } from "react-router-dom";

function Events() {
    const events = [
        {
            id: 1,
            title: "Tech Fest 2026",
            date: "August 15, 2026",
            location: "Main Auditorium",
        },
        {
            id: 2,
            title: "Cultural Fest",
            date: "August 20, 2026",
            location: "College Ground",
        },
        {
            id: 3,
            title: "Sports Meet",
            date: "August 25, 2026",
            location: "Sports Ground",
        },
    ];

    return (
        <div className="container py-5">
            <div className="d-flex justify-content-between mb-4">
                <h2 className="text-primary">
                    College Events
                </h2>

                <Link
                    to="/create-event"
                    className="btn btn-primary"
                >
                    + Create Event
                </Link>
            </div>

            <div className="row g-4">
                {events.map((event) => (
                    <div className="col-md-4" key={event.id}>
                        <div className="card shadow border-0 h-100">
                            <div className="card-body">
                                <h4 className="text-primary">
                                    {event.title}
                                </h4>

                                <p>
                                    <strong>Date:</strong> {event.date}
                                </p>

                                <p>
                                    <strong>Location:</strong>{" "}
                                    {event.location}
                                </p>

                                <Link
                                    to={`/events/${event.id}`}
                                    className="btn btn-outline-primary"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Events;