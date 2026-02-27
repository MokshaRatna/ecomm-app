import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {
    const navigate = useNavigate();

    useEffect(() => {
        // Remove login data
        localStorage.removeItem("username");
        localStorage.removeItem("password");
        localStorage.removeItem("isLoggedIn");

        // Redirect to homepage
        navigate("/");
    }, []);
}
export default Logout