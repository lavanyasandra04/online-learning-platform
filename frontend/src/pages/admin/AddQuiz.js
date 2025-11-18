import { useParams, useNavigate } from "react-router-dom";
import { getAdminCourses, saveAdminCourses } from "../../utils/admin";
import { useState } from "react";

export default function AddQuiz() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const courses = getAdminCourses();
  const course = courses.find(c => c.id == courseId);

  const [question, setQuestion] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [answer, setAnswer] = useState("");

  const saveQuiz = () => {
    const newQuiz = {
      question,
      options: [optionA, optionB, optionC],
      answer
    };

    course.quiz.push(newQuiz);
    saveAdminCourses(courses);
    navigate("/admin");
  };

  if (!course) return <h2>Course not found</h2>;

  return (
    <div className="container">
      <h1>Add Quiz to: {course.title}</h1>
      <input placeholder="Question" onChange={(e)=>setQuestion(e.target.value)} />
      <input placeholder="Option A" onChange={(e)=>setOptionA(e.target.value)} />
      <input placeholder="Option B" onChange={(e)=>setOptionB(e.target.value)} />
      <input placeholder="Option C" onChange={(e)=>setOptionC(e.target.value)} />
      <input placeholder="Correct Answer" onChange={(e)=>setAnswer(e.target.value)} />
      <button onClick={saveQuiz}>Save Quiz</button>
    </div>
  );
}
