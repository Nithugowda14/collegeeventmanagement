import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();

        navigate("/login");
    };

    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow border-0 p-4">
                        <h2 className="text-center text-primary mb-4">
                            Create Account
                        </h2>

                        <form onSubmit={handleRegister}>
                            <div className="mb-3">
                                <label className="form-label">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter full name"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter email"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Create password"
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">
                                    Role
                                </label>

                                <select className="form-select" required>
                                    <option value="">
                                        Select Role
                                    </option>

                                    <option value="STUDENT">
                                        Student
                                    </option>

                                    <option value="ORGANIZER">
                                        Organizer
                                    </option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                            >
                                Register
                            </button>
                        </form>

                        <p className="text-center mt-3">
                            Already have an account?{" "}
                            <Link to="/login">
                                Login
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;