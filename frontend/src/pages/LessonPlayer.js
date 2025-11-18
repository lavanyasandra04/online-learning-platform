import { useParams, Link } from "react-router-dom";
import { getAdminCourses } from "../utils/admin";
import { useEffect } from "react";

export default function LessonPlayer() {
  const { id } = useParams();

  const courses = getAdminCourses();
  let selectedCourse = null;
  let selectedLesson = null;

  courses.forEach(course => {
    course.lessons.forEach(lesson => {
      if (String(lesson.id) === String(id)) {
        selectedCourse = course;
        selectedLesson = lesson;
      }
    });
  });

  // Save lesson as watched
  useEffect(() => {
    if (!selectedLesson) return;

    const savedProgress = JSON.parse(localStorage.getItem("progress")) || {};
    if (!savedProgress[selectedCourse.id]) {
      savedProgress[selectedCourse.id] = { lessonsWatched: [], quizScore: null };
    }

    if (!savedProgress[selectedCourse.id].lessonsWatched.includes(selectedLesson.id)) {
      savedProgress[selectedCourse.id].lessonsWatched.push(selectedLesson.id);
    }

    localStorage.setItem("progress", JSON.stringify(savedProgress));
  }, [selectedLesson, selectedCourse]);

  if (!selectedLesson) return <div className="container"><h1>Lesson not found</h1></div>;

  return (
    <div className="container">
      <h1>{selectedLesson.title}</h1>

      <video width="700" controls>
        <source src={selectedLesson.videoUrl} type="video/mp4" />
      </video>

      <br />

      <Link to={`/course/${selectedCourse.id}`}>
        <button style={{ marginTop: 20 }}>Back to Course</button>
      </Link>
    </div>
  );
}
