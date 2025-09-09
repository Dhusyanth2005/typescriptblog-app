
import { Link } from "react-router-dom";

interface NavBarProps {
  isAuth: boolean;
  onLogout: () => void;
}

function NavBar({ isAuth, onLogout }: NavBarProps) {
  return (
    <nav style={{ marginBottom: "20px", borderBottom: "1px solid #ddd", padding: "10px" }}>
      <Link to="/" style={{ marginRight: "10px" }}>🏠 Home</Link>
      {isAuth ? (
        <button onClick={onLogout}>Logout</button>
      ) : (
        <>
          <Link to="/login" style={{ marginRight: "10px" }}>Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}
export default NavBar;
