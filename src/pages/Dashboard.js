import React from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
    return (
        <>

            <Navbar />
        <div className="container mt-4">

            <h2 className="text-center mb-4">
                SkillSwap Dashboard
            </h2>

            <div className="row">

                <div className="col-md-3 mb-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h4>👤</h4>
                            <h5>Profile</h5>
                            <p>Manage your profile</p>
                            <button className="btn btn-primary">
                                Open
                            </button>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h4>💡</h4>
                            <h5>Skills</h5>
                            <p>Add your skills</p>
                            <button className="btn btn-success"
                                    onClick={() => navigate("/skills")}
                            >
                                Open
                            </button>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h4>🤝</h4>
                            <h5>Requests</h5>
                            <p>View requests</p>
                            <button
                                className="btn btn-warning"
                                onClick={() => navigate("/requests")}
                            >
                                Open
                            </button>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card text-center shadow">
                        <div className="card-body">
                            <h4>📅</h4>
                            <h5>Sessions</h5>
                            <p>Upcoming sessions</p>
                            <button className="btn btn-info">
                                Open
                            </button>
                        </div>
                    </div>
                </div>

            </div>

            <div className="row mt-3">

                <div className="col-md-6 mb-3">
                    <div className="card shadow">
                        <div className="card-body">
                            <h5>Total Skills Offered</h5>
                            <h2>0</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-6 mb-3">
                    <div className="card shadow">
                        <div className="card-body">
                            <h5>Completed Sessions</h5>
                            <h2>0</h2>
                        </div>
                    </div>
                </div>

            </div>

        </div>
            </>
    );
}

export default Dashboard;