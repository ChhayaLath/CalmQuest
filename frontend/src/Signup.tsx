import { useState } from "react";
import validator from "validator";
import { useNavigate } from "react-router-dom";
import signupPic from "./assets/login.jpg";

const Signup = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!validator.isEmail(email)) {
      setError("Invalid email format");
      return;
    }

    if (
      validator.isStrongPassword(password, {
        minLength: 8,
        minLowercase: 1,
        minUppercase: 1,
        minNumbers: 1,
        minSymbols: 1,
      })
    ) {
      setLoading(true);
      try {
        const res = await fetch("http://localhost:5000/api/auth/signup", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", 
          body: JSON.stringify({ username, email, password }),
        });
        

        const data = await res.json();

        if (res.ok) {
          console.log({username});
          alert("Signed up successfully!");
          setError("");
          navigate("/login");
        } else {
          setError(data.message || "Signup failed");
        }
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    } else {
      setError("Password must be strong (8+ characters, with uppercase, lowercase, number, and symbol)");
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-screen w-full justify-center">
      <div className="bg-[#f7ebd8] flex-1 flex flex-col justify-center items-center px-6 py-10">
        <h1 className="text-[#98626f] text-4xl font-semibold text-center mb-8">
          Start now — <br /> because your mind deserves it!!
        </h1>

        <div className="bg-[#ba8274] w-full max-w-md rounded-xl p-6 shadow-lg">
          <div className="mb-4">
            <label className="text-[#e6cb9f] font-medium text-xl block mb-1">Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-[#f7ebd8] w-full p-2 rounded-md outline-none"
            />
          </div>

          <div className="mb-4">
            <label className="text-[#e6cb9f] font-medium text-xl block mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#f7ebd8] w-full p-2 rounded-md outline-none"
            />
          </div>

          <div className="mb-2">
            <label className="text-[#e6cb9f] font-medium text-xl block mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-[#f7ebd8] w-full p-2 rounded-md outline-none"
            />
          </div>

          {error && <p className="text-[#4b2c20] text-sm mt-3 text-center">{error}</p>}

          <button
            onClick={handleSignup}
            disabled={loading}
            className={`w-full bg-[#e6cb9f] text-[#4b2c20] rounded-md mt-6 px-6 py-2 text-xl font-medium transition 
              ${loading ? "opacity-50 cursor-not-allowed" : "hover:bg-[#d9b984]"}`}
          >
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </div>
      </div>

      <div className="hidden md:flex flex-1 justify-center items-center bg-[#f7ebd8]">
        <img
          src={signupPic}
          alt="Signup"
          className="w-96 h-96 object-cover rounded-lg shadow-md"
        />
      </div>
    </div>
  );
};

export default Signup;
