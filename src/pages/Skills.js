import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SkillService from "../services/SkillService";
import ExchangeRequestService from "../services/ExchangeRequestService";

function Skills() {

    const [skills, setSkills] = useState([]);

    const [skillName, setSkillName] = useState("");
    const [category, setCategory] = useState("");

    useEffect(() => {

        loadSkills();

    }, []);

    const loadSkills = () => {

        SkillService.getSkills()

            .then(res => {

                setSkills(res.data);

            })

            .catch(err => {

                console.log(err);

            });

    };

    const saveSkill = () => {

        SkillService.addSkill({

            skillName: skillName,
            category: category

        })

            .then(() => {

                alert("Skill Added");

                setSkillName("");
                setCategory("");

                loadSkills();

            });

    };

    const removeSkill = (id) => {

        SkillService.deleteSkill(id)

            .then(() => {

                alert("Skill Deleted");

                loadSkills();

            })

            .catch(err => console.log(err));

    };
    const requestSkill = (skill) => {

        const request = {

            skill: skill,
            status: "PENDING"

        };

        ExchangeRequestService.sendRequest(request)

            .then(() => {

                alert("Request Sent Successfully");

            })

            .catch(err => {

                console.log(err);
                alert("Failed to send request");

            });

    };
    return (

        <>

            <Navbar />

            <div className="container mt-4">

                <h2>My Skills</h2>

                <div className="mb-3">

                    <input

                        className="form-control"

                        placeholder="Enter Skill"

                        value={skillName}

                        onChange={(e)=>setSkillName(e.target.value)}

                    />

                </div>
                <div className="mb-3">

                    <input
                        className="form-control"
                        placeholder="Enter Category"
                        value={category}
                        onChange={(e)=>setCategory(e.target.value)}
                    />

                </div>

                <button

                    className="btn btn-success"

                    onClick={saveSkill}

                >

                    Add Skill

                </button>

                <hr/>

                <table className="table table-bordered">

                    <thead>

                    <tr>

                        <th>ID</th>

                        <th>Skill Name</th>
                        <th>Category</th>

                        <th>Action</th>
                        <th>Exchange</th>

                    </tr>

                    </thead>

                    <tbody>

                    {

                        skills.map(skill=>(

                            <tr key={skill.skillId}>

                                <td>{skill.skillId}</td>

                                <td>{skill.skillName}</td>

                                <td>{skill.category}</td>

                                <td>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => removeSkill(skill.skillId)}
                                    >
                                        Delete
                                    </button>

                                </td>
                                <td>

                                    <button
                                        className="btn btn-primary btn-sm"
                                        onClick={() => requestSkill(skill)}
                                    >
                                        Request
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                    </tbody>

                </table>

            </div>

        </>

    );

}

export default Skills;