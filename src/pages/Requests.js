import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ExchangeRequestService from "../services/ExchangeRequestService";

function Requests() {

    const [requests, setRequests] = useState([]);

    useEffect(() => {
        loadRequests();
    }, []);

    const loadRequests = () => {
        ExchangeRequestService.getRequests()
            .then(res => setRequests(res.data))
            .catch(err => console.log(err));
    };

    const accept = (id) => {
        ExchangeRequestService.acceptRequest(id)
            .then(() => {
                alert("Request Accepted");
                loadRequests();
            });
    };

    const reject = (id) => {
        ExchangeRequestService.rejectRequest(id)
            .then(() => {
                alert("Request Rejected");
                loadRequests();
            });
    };

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h2>Exchange Requests</h2>

                <table className="table table-bordered">

                    <thead>

                    <tr>
                        <th>ID</th>
                        <th>Skill</th>
                        <th>Sender</th>
                        <th>Receiver</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>

                    </thead>

                    <tbody>

                    {requests.map(request => (

                        <tr key={request.requestId}>

                            <td>{request.requestId}</td>

                            <td>{request.sender ? request.sender.name : "N/A"}</td>
                            <td>{request.receiver ? request.receiver.name : "N/A"}</td>
                            <td>{request.skill ? request.skill.skillName : "N/A"}</td>
                            <td>{request.status}</td>

                            <td>

                                {request.status === "PENDING" && (

                                    <>
                                        <button
                                            className="btn btn-success btn-sm me-2"
                                            onClick={() => accept(request.requestId)}
                                        >
                                            Accept
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => reject(request.requestId)}
                                        >
                                            Reject
                                        </button>
                                    </>

                                )}

                            </td>

                        </tr>

                    ))}

                    </tbody>

                </table>

            </div>
        </>
    );
}

export default Requests;