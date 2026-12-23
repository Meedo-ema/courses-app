import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Register({ title }) {
  useDocumentTitle(title);
  return <h1>Register Page</h1>;
}
