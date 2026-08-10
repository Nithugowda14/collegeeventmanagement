function MyRegistrations() {
    const registrations = [
        {
            event: "Tech Fest 2026",
            date: "August 15, 2026",
            status: "Registered",
        },
        {
            event: "Cultural Fest",
            date: "August 20, 2026",
            status: "Registered",
        },
        {
            event: "Sports Meet",
            date: "August 25, 2026",
            status: "Attended",
        },
    ];

    return (
        <div className="container py-5">
            <h2 className="text-primary mb-4">
                My Registrations
            </h2>

            <div className="card shadow border-0">
                <div className="card-body">
                    {registrations.map((item, index) => (
                        <div
                            key={index}
                            className="border-bottom py-3"
                        >
                            <h5>{item.event}</h5>

                            <p className="text-muted">
                                {item.date}
                            </p>

                            <span className="badge bg-primary">
                {item.status}
              </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default MyRegistrations;