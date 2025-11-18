import { useParams, useNavigate } from "react-router-dom";
import { getAdminCourses, saveAdminCourses } from "../../utils/admin";
import { useState } from "react";

export default function AddLesson() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const courses = getAdminCourses();
  const course = courses.find(c => c.id == courseId);

  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const saveLesson = () => {
    const lesson = {
      id: Date.now(),
      title,
      videoUrl,
      courseId: course.id
    };

    course.lessons.push(lesson);
    saveAdminCourses(courses);
    navigate("/admin");
  };

  if (!course) return <h2>Course not found</h2>;

  return (
    <div className="container">
      <h1>Add Lesson to: {course.title}</h1>
      <input placeholder="Lesson Title" onChange={(e)=>setTitle(e.target.value)} />
      <input placeholder="Video URL" onChange={(e)=>setVideoUrl(e.target.value)} />
      <button onClick={saveLesson}>Save Lesson</button>
    </div>
  );
}
