import { useParams, Link } from "react-router-dom";
import courses from "../data/courses";

export default function Course() {
  const { id } = useParams();
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return <h2>Course not found</h2>;

  return (
    <div className="container">
      <h1>{course.title}</h1>
      <p>{course.description}</p>
      <p><strong>Instructor:</strong> {course.instructor}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Price:</strong> {course.price}</p>

      <h2>Lessons</h2>
      {course.lessons.map(lesson => (
        <div key={lesson.id}>
          <h3>{lesson.title}</h3>
          <Link to={`/lesson/${lesson.id}`}><button>Watch Lesson</button></Link>
        </div>
      ))}

      <Link to={`/quiz/${course.id}`}><button style={{marginTop:20}}>Take Quiz</button></Link>
    </div>
  );
}
