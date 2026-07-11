import axios from "axios";

const API = "http://localhost:8080/api/users";

const getProfile = () => {
    return axios.get(API + "/profile", {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
        }
    });
};

const updateProfile = (user) => {
    return axios.put(API + "/profile", user, {
        headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
        }
    });
};

export default {
    getProfile,
    updateProfile
};