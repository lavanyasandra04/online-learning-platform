import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const login = () => {
    // Simple login, in real project you can validate user
    localStorage.setItem("studentLoggedIn", true);
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h1>Login</h1>
      <input placeholder="Email" />
      <input placeholder="Password" type="password" />
      <button onClick={login}>Login</button>
    </div>
  );
}
