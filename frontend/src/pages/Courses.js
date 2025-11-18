import { Link } from "react-router-dom";
import courses from "../data/courses";

export default function Courses() {
  return (
    <div className="container">
      <h1>All Courses</h1>
      <div className="course-grid">
        {courses.map(course => (
          <div className="course-card" key={course.id}>
            <img src={course.thumbnail} alt={course.title} />
            <h3>{course.title}</h3>
            <p>{course.description}</p>
            <p><strong>Instructor:</strong> {course.instructor}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Price:</strong> {course.price}</p>
            <Link to={`/course/${course.id}`}><button>View Course</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
