import { useContext } from "react";
import { NavLink } from "react-router";
import AuthContext from "../../context/AuthContext";

function Navbar() {
  const { loggedUser } = useContext(AuthContext);
  return (
    <nav className="site-nav">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/courses">Courses</NavLink>
      <NavLink to="/users">Useres</NavLink>
      {loggedUser ? (
        <span>welcome, {loggedUser.firstName}</span>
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
