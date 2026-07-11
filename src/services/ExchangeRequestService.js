import axios from "axios";

const API = "http://localhost:8080/api/requests";

const token = () => ({
    headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
    }
});

const sendRequest = (request) => {
    return axios.post(API, request, token());
};

const getRequests = () => {
    return axios.get(API, token());
};

const acceptRequest = (id) => {
    return axios.put(API + "/" + id + "/accept", {}, token());
};

const rejectRequest = (id) => {
    return axios.put(API + "/" + id + "/reject", {}, token());
};

const ExchangeRequestService = {
    sendRequest,
    getRequests,
    acceptRequest,
    rejectRequest
};

export default ExchangeRequestService;