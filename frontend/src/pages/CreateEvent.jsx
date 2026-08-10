import { useNavigate } from "react-router-dom";

function CreateEvent() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();

        alert("Event created successfully!");

        navigate("/events");
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow border-0 p-4">
                        <h2 className="text-primary mb-4">
                            Create Event
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">
                                    Event Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter event name"
                                    required
                                />
                            </div>

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">
                                        Date
                                    </label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">
                                        Time
                                    </label>

                                    <input
                                        type="time"
                                        className="form-control"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Location
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter location"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Description
                                </label>

                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder="Enter event description"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Create Event
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default CreateEvent;