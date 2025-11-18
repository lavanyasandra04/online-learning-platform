import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import LessonPlayer from "./pages/LessonPlayer";
import Quiz from "./pages/Quiz";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddCourse from "./pages/admin/AddCourse";
import AddLesson from "./pages/admin/AddLesson";
import AddQuiz from "./pages/admin/AddQuiz";
import Navbar from "./components/Navbar";


export default function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Student Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<Courses />} />
        <Route path="/lesson/:id" element={<LessonPlayer />} />
        <Route path="/quiz/:id" element={<Quiz />} />
        <Route path="/dashboard" element={<StudentDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/add-course" element={<AddCourse />} />
        <Route path="/admin/add-lesson/:courseId" element={<AddLesson />} />
        <Route path="/admin/add-quiz/:courseId" element={<AddQuiz />} />
        <Route path="/dashboard" element={<StudentDashboard />} />

      </Routes>
    </Router>
  );
}
