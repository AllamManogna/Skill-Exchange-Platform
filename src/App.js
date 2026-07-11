import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Skills from "./pages/Skills";
import Requests from "./pages/Requests";
import Sessions from "./pages/Sessions";
import Feedback from "./pages/Feedback";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/skills" element={<Skills />} />
                <Route path="/requests" element={<Requests />} />
                <Route path="/sessions" element={<Sessions />} />
                <Route path="/feedback" element={<Feedback />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;