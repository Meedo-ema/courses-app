import { useEffect, useRef, useState } from "react";
import ErrorMsg from "../components/ErrorMsg";
import "./login.css";
import Spinner from "../components/Spinner";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loggedUser, setLoggedUser] = useState(() => {
    const savedUser = localStorage.getItem("userData");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // const usernameFocus = useRef();
  // useEffect(() => {
  //   usernameFocus.current.focus();
  // }, []);

  //Functions
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (username.trim() === "" || password.trim() === "") {
      setError("Username & Password can't be empty");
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
      localStorage.setItem("userData", JSON.stringify(user));
      setLoggedUser(user);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userData");
    setLoggedUser(null);
    setUsername("");
    setPassword("");
    setError("");
  };

  if (loggedUser) {
    return (
      <div className="login-page">
        <div className="login-form">
          <div className="login-heading">
            <h1>Welcome Back {loggedUser.firstName}</h1>
            <p>You Have Been Logged In</p>
            <button className="login-submit" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    );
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
            // ref={usernameFocus}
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
