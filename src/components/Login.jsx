import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const found = users.find(
      u => u.username === username && u.password === password
    );

    if (found) {
      localStorage.setItem("username", username);
      localStorage.setItem("isLoggedIn", "true");
      navigate("/product");
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <>
      <Header />

      <div style={{ textAlign: "center", paddingTop: "120px" }}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        /><br /><br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        /><br /><br />

        <button onClick={handleLogin}>Login</button>

        <p>
          Don't have an account?{" "}
          <span style={{ color: "blue", cursor: "pointer" }} onClick={() => navigate("/signup")}>
            Signup here
          </span>
        </p>
      </div>

      <Footer />
    </>
  );
}

export default Login;
