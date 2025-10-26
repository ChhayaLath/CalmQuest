import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Login from "./Login";
import Landing from "./Landing";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Books from "./Books"
import Journal from "./Journal";
import OpenJournal from "./OpenJournal";
import GuidedJournal from "./GuidedJournal";
import JournalHistory from "./JournalHistory";
import Todo from "./Todo";
import Calmbot from "./Calmbot";
import Mood from "./Mood";
import Playlist from "./Playlist";
import { Navigate } from "react-router-dom";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user session exists
    const checkSession = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/session", {
          credentials: "include",
        });

        const data = await res.json();
        if (data.loggedIn) {
          setIsAuthenticated(true);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.error("Session check failed:", error);
      }
    };

    checkSession();
  }, []);

  if (loading) {
    return <div>Loading...</div>; 
  }

  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login setIsAuthenticated={setIsAuthenticated} />} />
        <Route path="/signup" element={<Signup />} />

        
        <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/journal" element={isAuthenticated ? <Journal /> : <Navigate to="/login" />} />
        <Route path="/openjournal" element={isAuthenticated ? <OpenJournal /> : <Navigate to="/login" />} />
        <Route path="/guidedjournal" element={isAuthenticated ? <GuidedJournal /> : <Navigate to="/login" />} />
        <Route path="/journalhistory" element={isAuthenticated ? <JournalHistory /> : <Navigate to="/login" />} />
        <Route path="/tasks" element={isAuthenticated ? <Todo /> : <Navigate to="/login" />} />
        <Route path="/books" element={isAuthenticated ? <Books /> : <Navigate to="/login" />} />
        <Route path="/calmbot" element={isAuthenticated ? <Calmbot /> : <Navigate to="/login" />} />
        <Route path="/mood" element={isAuthenticated ? <Mood /> : <Navigate to="/login" />} />
        <Route path="/playlist" element={isAuthenticated ? <Playlist /> : <Navigate to="/login" />} />
        </Routes>
    </Router>
  );
}

export default App;
