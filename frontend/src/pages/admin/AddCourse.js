import { useState } from "react";
import { getAdminCourses, saveAdminCourses } from "../../utils/admin";
import { useNavigate } from "react-router-dom";

export default function AddCourse() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [instructor, setInstructor] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  const saveCourse = () => {
    const courses = getAdminCourses();

    const newCourse = {
      id: Date.now(),
      title,
      description,
      instructor,
      duration,
      price,
      thumbnail,
      lessons: [],
      quiz: []
    };

    courses.push(newCourse);
    saveAdminCourses(courses);
    navigate("/admin");
  };

  return (
    <div className="container">
      <h1>Add Course</h1>
      <input placeholder="Course Title" onChange={(e)=>setTitle(e.target.value)} />
      <input placeholder="Course Description" onChange={(e)=>setDescription(e.target.value)} />
      <input placeholder="Instructor Name" onChange={(e)=>setInstructor(e.target.value)} />
      <input placeholder="Duration (e.g., 4 Months)" onChange={(e)=>setDuration(e.target.value)} />
      <input placeholder="Price" onChange={(e)=>setPrice(e.target.value)} />
      <input placeholder="Thumbnail URL" onChange={(e)=>setThumbnail(e.target.value)} />
      <button onClick={saveCourse}>Save Course</button>
    </div>
  );
}
