import { NavLink } from "react-router";
import useAuth from "../../hooks/useAuth";
function Navbar() {
  const { loggedUser, logoutUser } = useAuth();
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      {loggedUser && <NavLink to="/users">Useres</NavLink>}
      {loggedUser ? (
        <>
          <NavLink to="/profile">Profile</NavLink>
          <button onClick={logoutUser}>Logout</button>
        </>
      ) : (
        <>
          <NavLink to="/register">Register</NavLink>
          <NavLink to="/login">Login</NavLink>
        </>
      )}
    </nav>
  );
}
export default Navbar;
