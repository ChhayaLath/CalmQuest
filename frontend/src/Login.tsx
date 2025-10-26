import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import loginImage from "./assets/login.jpg";

// Define the props interface for Login component
interface LoginProps {
  setIsAuthenticated: React.Dispatch<React.SetStateAction<boolean>>;
}

const Login: React.FC<LoginProps> = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError("Please fill in both fields.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
        credentials: "include",
      });

      const data = await res.json();

      if (res.ok) {
        setError("");
        alert("Login successful!");
        setIsAuthenticated(true); // Update authentication state
        navigate("/dashboard"); // Redirect to the dashboard
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="bg-[#f7ebd8] h-screen w-full flex justify-center items-center">
      <div className="mr-10">
        <img src={loginImage} className="w-80 h-80 rounded-lg shadow-md" alt="Login" />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="text-[#98626f] text-4xl font-semibold text-center mb-6 px-10">
          Start now - <br /> because your mind deserves it!!
        </h1>

        <div className="bg-[#ba8274] h-auto w-96 rounded-xl flex flex-col items-center p-6 shadow-lg">
          <div className="w-full mb-4">
            <label className="block text-[#e6cb9f] font-medium text-2xl mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#f7ebd8] w-full p-2 rounded-md outline-none"
            />
          </div>

          <div className="w-full mb-2">
            <label className="block text-[#e6cb9f] font-medium text-2xl mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-[#f7ebd8] w-full p-2 rounded-md outline-none"
            />
          </div>

          {error && (
            <p className="text-red-200 text-sm mt-1 text-center w-full">{error}</p>
          )}

          <button
            className="bg-[#e6cb9f] rounded-md mt-4 px-6 py-2 text-2xl text-[#98626f] font-medium hover:bg-[#d9b984] transition"
            onClick={handleLogin}
          >
            Login
          </button>

          <Link
            to={"/signup"}
            className="text-center mt-4 text-[#e6cb9f] cursor-pointer hover:underline text-xl"
          >
            Don't have an account?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
