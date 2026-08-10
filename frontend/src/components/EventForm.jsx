function EventForm({ onSubmit }) {
    return (
        <form onSubmit={onSubmit}>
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

            <div className="mb-3">
                <label className="form-label">
                    Date
                </label>

                <input
                    type="date"
                    className="form-control"
                    required
                />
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

            <button
                type="submit"
                className="btn btn-primary"
            >
                Create Event
            </button>
        </form>
    );
}

export default EventForm;