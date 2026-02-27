import { Link, useNavigate } from "react-router-dom";

function Header() {
  const name = localStorage.getItem("username");
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("username");
    localStorage.removeItem("password");
    localStorage.removeItem("isLoggedIn");

    navigate("/");
    window.location.reload();
  }

  return (
    <header>
      <h1>🛍️ KL University Shop</h1>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/product">Product</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/admin">Admin</Link>

        {name && (
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        )}
      </nav>

      <div id="user-display">{name ? `Welcome, ${name}` : ""}</div>
    </header>
  );
}

export default Header;
