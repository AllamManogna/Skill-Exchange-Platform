import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import ProfileService from "../services/ProfileService";

function Profile() {

    const [user, setUser] = useState({
        name: "",
        email: "",
        bio: ""
    });

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = () => {
        ProfileService.getProfile()
            .then(res => setUser(res.data))
            .catch(err => console.log(err));
    };

    const update = () => {

        console.log("Update button clicked");

        ProfileService.updateProfile(user)
            .then(() => {
                alert("Profile Updated");
            })
            .catch(err => {
                console.log(err);
                alert("Error updating profile");
            });

    };   // <-- This closing brace was missing

    return (
        <>
            <Navbar />

            <div className="container mt-4">

                <h2>My Profile</h2>

                <div className="mb-3">
                    <label>Name</label>

                    <input
                        className="form-control"
                        value={user.name}
                        onChange={(e) =>
                            setUser({ ...user, name: e.target.value })
                        }
                    />
                </div>

                <div className="mb-3">
                    <label>Email</label>

                    <input
                        className="form-control"
                        value={user.email}
                        disabled
                    />
                </div>

                <div className="mb-3">
                    <label>Bio</label>

                    <textarea
                        className="form-control"
                        value={user.bio}
                        onChange={(e) =>
                            setUser({ ...user, bio: e.target.value })
                        }
                    />
                </div>

                <button
                    className="btn btn-primary"
                    onClick={update}
                >
                    Update Profile
                </button>

            </div>
        </>
    );
}

export default Profile;