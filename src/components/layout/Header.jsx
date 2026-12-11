import Navbar from "./Navbar";
import { Link } from "react-router";
function Header() {
  return (
    <header className="site-header">
      <div>
        <Link className="site-logo" to="/">
          Blue Lock Camp
        </Link>
      </div>

      <Navbar />
    </header>
  );
}
export default Header;
