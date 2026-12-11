import Card from "../components/courses/Card";
import courses from "../data/courses";
import Stats from "../components/courses/Stats";
import { useState } from "react";
import Filter from "../components/courses/Filter";
import "./courses.css";

export default function Courses() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [specialOnly, setSpecialOnly] = useState(false);

  const allFiltetedCourses = courses.filter((course) => {
    if (!course.title.toLowerCase().includes(search.toLowerCase()))
      return false;
    if (typeFilter === "free" && course.price !== 0) {
      return false;
    }
    if (typeFilter === "paid" && course.price === 0) {
      return false;
    }
    if (specialOnly) {
      return course.isSpecial;
    }
    return true;
  });
  return (
    <>
      <Stats courses={allFiltetedCourses} />
      <Filter
        search={search}
        setSearch={setSearch}
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        specialOnly={specialOnly}
        setSpecialOnly={setSpecialOnly}
      />
      <div className="courses" id="courses">
        {allFiltetedCourses.map((course) => (
          <Card key={course.id} {...course} />
        ))}
      </div>
    </>
  );
}
