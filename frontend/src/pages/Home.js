import { Link } from "react-router-dom";
import courses from "../data/courses";

export default function Home() {
  return (
    <div className="container">
      <h1>Welcome to Online Learning Platform</h1>
      <p>Learn new skills from top instructors</p>

      <h2>Top Courses</h2>
      <div className="course-grid">
        {courses.slice(0,3).map(course => (
          <div className="course-card" key={course.id}>
            <img src={course.thumbnail} alt={course.title} />
            <h3>{course.title}</h3>
            <p>{course.description.slice(0, 100)}...</p>
            <Link to={`/course/${course.id}`}><button>View Course</button></Link>
          </div>
        ))}
      </div>
    </div>
  );
}
