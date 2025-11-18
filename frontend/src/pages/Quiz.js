import { useParams } from "react-router-dom";
import { getAdminCourses } from "../utils/admin";
import { useState, useEffect } from "react";
import { getCourseProgress, saveCourseProgress } from "../utils/progress";

export default function Quiz() {
  const { id } = useParams();
  const courses = getAdminCourses();
  const course = courses.find(c => String(c.id) === String(id));

  const [selected, setSelected] = useState({});
  const [score, setScore] = useState(null);
  const [alreadyAttempted, setAlreadyAttempted] = useState(false);

  useEffect(() => {
    const progress = getCourseProgress(course.id);
    if (progress) {
      setScore(progress.score);
      setAlreadyAttempted(true);
    }
  }, [course]);

  if (!course) return <h1>Quiz not found</h1>;

  const submitQuiz = () => {
    let result = 0;

    course.quiz.forEach((q, index) => {
      if (selected[index] === q.answer) result++;
    });

    setScore(result);
    setAlreadyAttempted(true);
    saveCourseProgress(course.id, result);
  };

  return (
    <div className="container">
      <h1>{course.title} Quiz</h1>

      {course.quiz.length === 0 && <p>No quiz added yet.</p>}

      {alreadyAttempted && (
        <p style={{ color: "green" }}>
          You have already attempted this quiz.
        </p>
      )}

      {!alreadyAttempted &&
        course.quiz.map((q, index) => (
          <div key={index}>
            <h3>{q.question}</h3>

            {q.options.map((opt, i) => (
              <div key={i}>
                <input
                  type="radio"
                  name={`q${index}`}
                  onChange={() => setSelected({ ...selected, [index]: opt })}
                />
                {opt}
              </div>
            ))}
          </div>
        ))}

      {!alreadyAttempted && course.quiz.length > 0 && (
        <button onClick={submitQuiz}>Submit Quiz</button>
      )}

      {score !== null && (
        <h2>Your Score: {score} / {course.quiz.length}</h2>
      )}
    </div>
  );
}
