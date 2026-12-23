import { useEffect, useRef, useState } from "react";
import Spinner from "../components/Spinner";
import ErrorMsg from "../components/ErrorMsg";
import "./users.css";
import useDocumentTitle from "../hooks/useDocumentTitle";
// import users from "../data/users";

export default function Users({ title }) {
  useDocumentTitle(title);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const usersHeadingRef = useRef();
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://dummyjson.com/users");
        if (!res.ok) throw new Error("Failed to fetsh users ...");
        const data = await res.json();
        setUsers(data.users);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUsers();
  }, []);

  function scrollToUsersTop() {
    usersHeadingRef.current.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <>
      <h1 ref={usersHeadingRef}>Users</h1>

      {isLoading && <Spinner />}

      {error && <ErrorMsg error={error} />}

      {!isLoading && !error && users.length === 0 && (
        <ErrorMsg
          error={"There is no users ..."}
          errorBoxColor="notif-box"
          errorIcon="notif-icon"
        />
      )}

      <div className="users-grid">
        {users.map((user) => (
          <article className="user-card" key={user.id}>
            <div className="user-card-header">
              <h2 className="user-card-name">
                {user.name} {user.lastname}
              </h2>
            </div>
            <dl className="user-card-details">
              <div className="user-card-detail">
                <dt>Age</dt>
                <dd>{user.age}</dd>
              </div>
              <div className="user-card-detail">
                <dt>Gender</dt>
                <dd>{user.gender}</dd>
              </div>
            </dl>
          </article>
        ))}
        <button onClick={scrollToUsersTop}>ScrollToTop</button>
      </div>
    </>
  );
}
