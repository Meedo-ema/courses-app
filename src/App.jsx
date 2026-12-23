import "./App.css";
//Import Layout
import MasterLayout from "./components/layout/MasterLayout";
import SimpleLayout from "./components/layout/SimpleLayout";

//Import Pages
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import About from "./pages/About";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";
import CourseDetails from "./pages/CourseDetails";
import Users from "./pages/Users";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";

function App() {
  return (
    <>
      <Routes>
        <Route element={<MasterLayout />}>
          <Route path="/" element={<Home title="Home" />} />
          <Route path="/about" element={<About title="About" />} />
          <Route path="/courses" element={<Courses title="Courses" />} />
          <Route path="/courses/:id" element={<CourseDetails title />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/users" element={<Users title="Users" />} />
            <Route path="/profile" element={<Profile title="Profile" />} />
          </Route>
          <Route path="/login" element={<Login title="Login" />} />
        </Route>
        <Route element={<SimpleLayout />}>
          <Route path="/register" element={<Register title="Register" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
