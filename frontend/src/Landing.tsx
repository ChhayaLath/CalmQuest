import { useNavigate } from "react-router-dom";
import logo from "./assets/logo.png";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f7ebd8] h-screen justify-center flex flex-col text-center px-6">
      <div className="flex flex-col items-center">
        <img src={logo} alt="logo" className="mb-4 w-32 h-32" />
        <h1 className="text-[#98626f] text-5xl font-bold">CalmQuest</h1>
        <h4 className="text-[#a96b6c] text-3xl font-semibold m-7">
          Discover Calmness, Embrace Wellness!!
        </h4>
        <button
          onClick={() => navigate("/login")}
          className="w-24 text-xl font-bold p-2 rounded-lg shadow-md hover text-[#F7EBD8] bg-[#CB9C7D] items-center justify-center"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Landing;
