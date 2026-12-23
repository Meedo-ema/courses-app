import Card from "../components/courses/Card";
import Stats from "../components/courses/Stats";
import { useEffect, useState } from "react";
import Filter from "../components/courses/Filter";
import "./courses.css";
import courses from "../data/courses";
import Spinner from "../components/Spinner";
import ErrorMsg from "../components/ErrorMsg";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function Courses({ title }) {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [specialOnly, setSpecialOnly] = useState(false);

  useDocumentTitle(title);

  console.log(document.title);
  //API
  // const [courses, setCourses] = useState([]);
  // const [isLoading, setIsLoading] = useState(true);
  // const [error, setError] = useState("");
  //
  // useEffect(() => {
  //   const fetchCourses = async () => {
  //     try {
  //       const res = await fetch(
  //         "https://6b1c53987373e3cd83ec9d3c.mockapi.io/courses/courses",
  //       );
  //       if (!res.ok)
  //         throw new Error(
  //           "A proplem occured while trying to fetch courses ...",
  //         );
  //       const data = await res.json();
  //       setCourses(data);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };
  //   fetchCourses();
  // }, []);
  //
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
      {/* {isLoading && <Spinner />} */}
      {/* {error && <ErrorMsg error={error} />} */}
      {/* {!isLoading && !error && courses.length === 0 && ( */}
      {/*   <ErrorMsg */}
      {/*     error={"No Courses to display"} */}
      {/*     errorBoxColor="notif-box" */}
      {/*     errorIcon="notif-icon" */}
      {/*   /> */}
      {/* )} */}
      <div className="courses" id="courses">
        {allFiltetedCourses.map((course) => (
          <Card key={course.id} {...course} />
        ))}
      </div>
    </>
  );
}
