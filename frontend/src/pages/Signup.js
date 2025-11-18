import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const signup = () => {
    // Save student info if needed, here we just auto-login
    localStorage.setItem("studentLoggedIn", true);
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h1>Create Account</h1>
      <input placeholder="Name" />
      <input placeholder="Email" />
      <input placeholder="Password" type="password" />
      <button onClick={signup}>Signup</button>
    </div>
  );
}
