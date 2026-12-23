import { Link } from "react-router";
import "./not-found.css";
import useDocumentTitle from "../hooks/useDocumentTitle";
export default function NotFound({ title }) {
  useDocumentTitle(title);
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Page Not Found</h2>
      <p>Oops :( This Page Not Found!</p>
      <Link to="/">Back To Home Page</Link>
    </div>
  );
}
