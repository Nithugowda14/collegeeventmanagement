function Attendance() {
    const attendance = [
        {
            event: "Tech Fest 2026",
            date: "August 15, 2026",
            status: "Present",
        },
        {
            event: "Cultural Fest",
            date: "August 20, 2026",
            status: "Present",
        },
        {
            event: "Sports Meet",
            date: "August 25, 2026",
            status: "Absent",
        },
    ];

    return (
        <div className="container py-5">
            <h2 className="text-primary mb-4">
                Attendance
            </h2>

            <div className="card shadow border-0">
                <div className="card-body">
                    {attendance.map((item, index) => (
                        <div
                            key={index}
                            className="border-bottom py-3"
                        >
                            <h5>{item.event}</h5>

                            <p className="text-muted">
                                {item.date}
                            </p>

                            <span
                                className={
                                    item.status === "Present"
                                        ? "badge bg-success"
                                        : "badge bg-danger"
                                }
                            >
                {item.status}
              </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Attendance;