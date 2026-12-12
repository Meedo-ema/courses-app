import { useEffect, useState } from "react";
// import users from "../data/users";

export default function Users() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.users));
  }, []);

  return (
    <>
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.firstName}</h2>
          <h2>{user.email}</h2>
        </div>
      ))}
    </>
  );
}
