// import { useState } from "react";
import { Link } from "react-router";

function Card({
  id,
  title,
  lessons,
  price = 0,
  challenges,
  // description,
  isSpecial = false,
}) {
  // const [isVisible, setVisible] = useState(false);
  return (
    <div className="course-card" id={`card-${id}`}>
      <h3>
        #{id} - {title}
      </h3>
      <p className="lessons-count">
        {lessons === undefined ? "No Lessons" : `Lessons Count: ${lessons}`}
      </p>
      <div className="info">
        {price === 0 ? (
          <span className="free">Free</span>
        ) : (
          <span>{price} EGP</span>
        )}
        <span>{challenges === "Yes" ? "Has Challenges" : "No Challenges"}</span>
      </div>
      {isSpecial && <span className="special">Special</span>}
      {/* {description && ( */}
      {/*   <button */}
      {/*     className="description-toggle" */}
      {/*     type="button" */}
      {/*     onClick={() => setVisible(!isVisible)} */}
      {/*     aria-expanded={isVisible} */}
      {/*   > */}
      {/*     {isVisible ? "Hide Description" : "Show Description"} */}
      {/*   </button> */}
      {/* )} */}

      {/* {isVisible && <p className="course-description">{description}</p>} */}
      <Link to={`/courses/${id}`} className="description-toggle">
        View Course
      </Link>
    </div>
  );
}

export default Card;
