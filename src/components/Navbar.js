import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav style={{ padding: "10px", background: "#333" }}>
            <Link to="/dashboard" style={{ color: "white", marginRight: "20px" }}>
                Dashboard
            </Link>

            <Link to="/skills" style={{ color: "white", marginRight: "20px" }}>
                Skills
            </Link>

            <Link to="/profile" style={{ color: "white", marginRight: "20px" }}>
                Profile
            </Link>
        </nav>
    );
}

export default Navbar;