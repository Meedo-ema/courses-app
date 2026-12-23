import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Home({ title }) {
  useDocumentTitle(title);

  return <h2>Home Page</h2>;
}
