import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("studentLoggedIn"); // Simple flag

  const logout = () => {
    localStorage.removeItem("studentLoggedIn");
    navigate("/login");
  };

  return (
    <nav>
      <Link to="/">Home</Link>

      {user ? (
        <>
          <Link to="/dashboard">Dashboard</Link>
          <button onClick={logout} style={{ marginLeft: "10px" }}>Logout</button>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup" style={{ marginLeft: "10px" }}>Signup</Link>
        </>
      )}

      <Link to="/admin" style={{ marginLeft: "10px" }}>Admin</Link>
    </nav>
  );
}
