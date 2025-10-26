import React, { useState, useEffect } from "react";
import book from "./assets/book.png";
import calmbot from "./assets/Calmbot.png";
import journal from "./assets/journal.png";
import { Link } from "react-router-dom";
import mood from "./assets/mood.png";
import music from "./assets/music.png";
import todo from "./assets/todo.png";

const Dashboard: React.FC = () => {
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/session", {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        if (data.loggedIn) {
          setUsername(data.user.username);
        }
      } catch (error) {
        console.error("Error checking session:", error);
      }
    };
    checkSession();
  }, []);
  return (
    <div className="bg-[#f8e8d5] text-[#5a3d2b] min-h-screen">
      <nav className="bg-[#c49a7d] py-4 px-8 flex justify-between items-center shadow-md">
      <img src="./src/assets/logo.png" className="h-8" />
      <div className="space-x-10 text-white font-medium mr-20">
          <a href="#" className="text-[#f3e3c9]">Home</a>
          <a href="#" className="text-[#f3e3c9] ">About Us</a>
          <a href="#" className="text-[#f3e3c9] ">Contact Us</a>
        </div>
      </nav>

      <div className="text-center m-8 p-4 rounded-lg border bg-[#ebd3ad]">
        <h2 className="text-4xl font-bold text-[#98626f] ">Welcome {username || "User"} !!</h2>
        <p className="text-xl text-[#98626f] font-semibold" >You are the author of your story—make it inspiring</p>
      </div>

      <div className="grid grid-cols-3 gap-6 m-4">
        <Link to={'/mood'}><Card title="Mood Tracker" image={mood} bgColor="bg-[#ebd3ad]" textColor="text-[#a96b6c]" /></Link>
        <Link to={'/playlist'}><Card title="Playlist" image={music} bgColor="bg-[#a96b6c]" textColor="text-[#ebd3ad]" /></Link>
        <Link to={"/tasks"}><Card title="To-Do List" image={todo} bgColor="bg-[#a96b6c]" textColor="text-[#ebd3ad]" /></Link>
        <Link to={"/books"}><Card title="Books" image={book} bgColor="bg-[#ebd3ad]" textColor="text-[#a96b6c]" /></Link>
      <Link to={"/calmbot"}><Card title="Ask CalmBot" image={calmbot} bgColor="bg-[#ebd3ad]" textColor="text-[#a96b6c]" /></Link>
      <Link to={"/journal"}><Card title="Journal Prompts" image={journal} bgColor="bg-[#a96b6c]" textColor="text-[#ebd3ad]" /></Link>
      </div>

      {/* about  */}
      <div className="bg-[#dcba85] p-8 mt-12 text-center text-[#98626f]">
  <h3 className="text-2xl font-semibold mb-4">About Us</h3>
  <p className="text-xl max-w-3xl mx-auto mb-6">
    At CalmQuest, we believe everyone deserves a calm mind and a peaceful heart. We understand the pressures students face — from academic stress to social expectations. Our mission is to create a safe space where students can manage anxiety, develop mindfulness habits, and build emotional resilience.
  </p>
  
  <h4 className="text-2xl font-medium text-[#a45769] mb-3">What We Offer</h4>
  <ul className="text-xl text-left text-[#98626f] max-w-3xl mx-auto list-disc list-inside">
    <li><strong>Journaling Prompts:</strong> Thought-provoking prompts to help you express your thoughts and reduce anxiety.</li>
    <li><strong>Curated Spotify Playlists:</strong> Handpicked soothing tracks to boost focus and relaxation.</li>
    <li><strong>Book Recommendations:</strong> Carefully selected mindfulness books with direct links for easy access.</li>
    <li><strong>Community Connect:</strong> A platform to share experiences, seek support, and connect with like-minded individuals.</li>
    <li><strong>CalmBot:</strong> Your AI companion offering stress relief tips, positive affirmations, and mindfulness guidance.</li>
    <li><strong>To-Do List:</strong> Organize tasks, manage your schedule, and stay productive without feeling overwhelmed.</li>
    <li><strong>Mood Tracker:</strong> Log your emotions daily and identify patterns to improve mental well-being.</li>
  </ul>
</div>

      <footer className="bg-[#654531] text-[#f3e3c9] text-center py-4 mt-6">
        <p>&copy; Copyright 2025</p>
      </footer>
    </div>
  );
};

const Card: React.FC<{ title: string; image: string; bgColor: string; textColor: string }> = ({ title, image, bgColor, textColor }) => {
  return (
    <div className={`${bgColor} ${textColor} p-6 rounded-lg shadow-lg flex flex-col items-center`}>
      <img src={image} className="w-48 mb-5 h-52" />
      <h4 className="text-2xl font-bold mt-3">{title}</h4>
    </div>
  );
};

export default Dashboard;
