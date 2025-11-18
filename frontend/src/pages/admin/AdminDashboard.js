import { Link } from "react-router-dom";
import { getAdminCourses } from "../../utils/admin";

export default function AdminDashboard() {
  const courses = getAdminCourses();

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>

      <Link to="/admin/add-course">
        <button>Add New Course</button>
      </Link>

      <h2 style={{ marginTop: 30 }}>All Courses</h2>
      {courses.length === 0 && <p>No courses found.</p>}

      {courses.map(course => (
        <div key={course.id} style={{ marginBottom: 15 }}>
          <h3>{course.title}</h3>
          <p>{course.description}</p>
          <p><strong>Instructor:</strong> {course.instructor || "Admin"}</p>

          <Link to={`/admin/add-lesson/${course.id}`}>
            <button>Add Lesson</button>
          </Link>

          <Link to={`/admin/add-quiz/${course.id}`}>
            <button style={{ marginLeft: 10 }}>Add Quiz</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
