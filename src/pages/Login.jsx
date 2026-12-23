import { useEffect, useRef, useState } from "react";
import ErrorMsg from "../components/ErrorMsg";
import "./login.css";
import Spinner from "../components/Spinner";
import useAuth from "../hooks/useAuth";
import { Navigate, useLocation } from "react-router";
import useDocumentTitle from "../hooks/useDocumentTitle";
const Login = ({ title }) => {
  useDocumentTitle(title);
  const { loggedUser, loginUser } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const location = useLocation();
  const usernameRef = useRef(null);
  const passwordRef = useRef(null);

  //Functions
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (username.trim() === "") {
      setError("Username can't be empty");
      usernameRef.current.focus();
      return;
    }
    if (password.trim() === "") {
      setError("Password can't be empty");
      passwordRef.current.focus();
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/user/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error("Invalid username or password!");
      const user = {
        id: data.id,
        firstName: data.firstName,
      };
      loginUser(user);
      setUsername("");
      setPassword("");
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (loggedUser) {
    return <Navigate to={location.state?.from || "/profile"} replace />;
  }

  return (
    <>
      {isLoading && <Spinner />}

      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-title">Welcome Back</h1>
        <p className="login-subtitle">
          Sign in to keep learning, track your progress and pick up where you
          left off.
        </p>
        <div className="login-field">
          <label className="login-label" htmlFor="username">
            Username
          </label>
          <input
            ref={usernameRef}
            className="login-input"
            type="text"
            name="username"
            value={username}
            autoComplete="username"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="login-field">
          <label className="login-label" htmlFor="password">
            Password
          </label>
          <input
            ref={passwordRef}
            className="login-input"
            type="password"
            name="password"
            value={password}
            autoComplete="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {error && <ErrorMsg error={error} />}
        <button className="login-submit" type="submit" disabled={isLoading}>
          Login
        </button>
      </form>
    </>
  );
};

export default Login;
