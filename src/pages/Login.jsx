import { useState } from "react";
import ErrorMsg from "../components/ErrorMsg";
import "./login.css";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  //Functions
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (userName.trim() === "" || password.trim() === "") {
      setError("Username & Password can't be empty");
      return;
    }
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1 className="login-title">Welcome Back</h1>
      <p className="login-subtitle">
        Sign in to keep learning, track your progress and pick up where you left
        off.
      </p>
      <div className="login-field">
        <label className="login-label" htmlFor="username">
          Username
        </label>
        <input
          className="login-input"
          type="text"
          name="username"
          value={userName}
          autoComplete="username"
          onChange={(e) => setUserName(e.target.value)}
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
      <button className="login-submit" type="submit">
        Login
      </button>
    </form>
  );
};

export default Login;
