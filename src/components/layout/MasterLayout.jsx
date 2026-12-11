import { Outlet } from "react-router";
import Footer from "./Footer";
import Header from "./Header";

export default function MasterLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
