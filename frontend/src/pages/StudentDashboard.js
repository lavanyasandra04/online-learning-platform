import { useEffect, useState } from "react";
import { getAdminCourses } from "../utils/admin";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const [courses, setCourses] = useState([]);
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const allCourses = getAdminCourses();
    setCourses(allCourses);

    // Get saved progress
    const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
    setProgress(savedProgress);
  }, []);

  const completedLessons = (courseId) => {
    return progress[courseId]?.lessonsWatched?.length || 0;
  };

  const quizScore = (courseId) => {
    return progress[courseId]?.quizScore ?? null;
  };

  return (
    <div className="container">
      <h1>Student Dashboard</h1>

      {courses.length === 0 && <p>No courses available yet.</p>}

      {courses.map(course => {
        const totalLessons = course.lessons.length;
        const watchedLessons = completedLessons(course.id);

        return (
          <div key={course.id} className="course-card">
            <h2>{course.title}</h2>
            <p>{course.description}</p>

            <p>
              Lessons Completed: {watchedLessons} / {totalLessons}{" "}
              {totalLessons > 0 ? `(${((watchedLessons / totalLessons) * 100).toFixed(0)}%)` : ""}
            </p>

            <p>
              Quiz Score: {quizScore(course.id) !== null ? `${quizScore(course.id)} / ${course.quiz.length}` : "Not attempted"}
            </p>

            <Link to={`/course/${course.id}`}>
              <button>Go to Course</button>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
