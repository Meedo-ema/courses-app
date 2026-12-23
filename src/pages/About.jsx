import useDocumentTitle from "../hooks/useDocumentTitle";

export default function About({ title }) {
  useDocumentTitle(title);
  return <h1>About Page</h1>;
}
