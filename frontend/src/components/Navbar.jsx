import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#222", color: "#fff" }}>
      <Link to="/" style={{ color: "#fff", marginRight: 15 }}>Dashboard</Link>
      <Link to="/courses" style={{ color: "#fff", marginRight: 15 }}>Courses</Link>
      <Link to="/lessons" style={{ color: "#fff", marginRight: 15 }}>Lessons</Link>
      <Link to="/profile" style={{ color: "#fff", marginRight: 15 }}>Profile</Link>
      <button onClick={handleLogout} style={{ marginLeft: 20 }}>Logout</button>
    </nav>
  );
};

export default Navbar;
