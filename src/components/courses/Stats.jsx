function Stats({ courses }) {
  const totalCourses = courses.length;
  const paidCourses = courses.filter((course) => course.price > 0).length;
  const freeCourses = courses.filter((course) => course.price === 0).length;
  const specialCourses = courses.filter(
    (course) => course.isSpecial === true,
  ).length;
  return (
    <div className="course-stats">
      <div className="course-stats-item">
        <span>{totalCourses}</span>
        <p>Total Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{paidCourses}</span>
        <p>Paid Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{freeCourses}</span>
        <p>Free Courses</p>
      </div>
      <div className="course-stats-item">
        <span>{specialCourses}</span>
        <p>Special Courses</p>
      </div>
    </div>
  );
}

export default Stats;
