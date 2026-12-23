import { Link, useParams } from "react-router";
import courses from "../data/courses";
import "./course-details.css";
import useDocumentTitle from "../hooks/useDocumentTitle";
export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((course) => course.id === Number(id));
  useDocumentTitle(!course ? "Not found" : course.title);
  if (!course) {
    return (
      <div className="course-details-empty">
        <h1>Course Not Found</h1>
        <p>The Course You Are Looking For Is Not Found</p>
        <Link to="/courses">Back To Courses</Link>
      </div>
    );
  }

  //Find CourseIndex
  const courseIndex = courses.findIndex((course) => course.id === Number(id));
  const prevCourse = courses[courseIndex - 1];
  const nextCourse = courses[courseIndex + 1];

  const {
    title,
    lessons,
    price,
    level,
    requirements,
    challenges,
    description,
    isSpecial,
  } = course;

  return (
    <article className="course-details">
      <div className="course-details-header">
        <div className="course-details-badges">
          <span className="course-details-level">{level}</span>
          {isSpecial && (
            <span className="course-details-special">Special Course</span>
          )}
        </div>

        <h1>{title}</h1>
        <p className="course-details-description">{description}</p>
      </div>

      <div className="course-details-body">
        <div className="course-details-stats">
          <div className="course-details-stat">
            <span>Lessons</span>
            <strong>{lessons === undefined ? "Not Available" : lessons}</strong>
          </div>

          <div className="course-details-stat">
            <span>Price</span>
            <strong>{price === 0 ? "Free" : `${price} EGP`}</strong>
          </div>

          <div className="course-details-stat">
            <span>Challenges</span>
            <strong>
              {challenges === "Yes" ? "Included" : "Not Included"}
            </strong>
          </div>
        </div>

        <section className="course-details-requirements">
          <h2>Before You Start</h2>
          <p>{requirements}</p>
        </section>
      </div>

      <nav className="course-navigation" aria-label="Course Navigation">
        {prevCourse ? (
          <Link
            className="course-navigation-link course-navigation-prev"
            to={`/courses/${prevCourse.id}`}
          >
            <span>Previous Course</span>
            <strong>{prevCourse.title}</strong>
          </Link>
        ) : (
          <span className="course-navigation-disabled course-navigation-prev">
            No Previous Course
          </span>
        )}

        {nextCourse ? (
          <Link
            className="course-navigation-link course-navigation-next"
            to={`/courses/${nextCourse.id}`}
          >
            <span>Next Course</span>
            <strong>{nextCourse.title}</strong>
          </Link>
        ) : (
          <span className="course-navigation-disabled course-navigation-next">
            No Next Course
          </span>
        )}
      </nav>
    </article>
  );
}
