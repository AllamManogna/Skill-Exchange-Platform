import axios from "axios";

const API = "http://localhost:8080/api/skills";

const getSkills = () => {

    return axios.get(API, {

        headers: {

            Authorization:
                "Bearer " + localStorage.getItem("token")

        }

    });

};

const addSkill = (skill) => {

    return axios.post(API,
        skill,
        {

            headers: {

                Authorization:
                    "Bearer " + localStorage.getItem("token")

            }

        });
};
    const deleteSkill = (id) => {

        return axios.delete(`${API}/${id}`, {

            headers: {
                Authorization: "Bearer " + localStorage.getItem("token")
            }

        });

    };



export default {

    getSkills,
    addSkill,
    deleteSkill

};