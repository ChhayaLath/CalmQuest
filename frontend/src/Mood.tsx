import React, { useState, useEffect } from "react";
import axios from "axios";

interface MoodEntry {
  result: string;
  tip: string;
  gratitude: string;
}

const MoodTracker: React.FC = () => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [mood, setMood] = useState<{ result: string; tip: string } | null>(null);
  const [gratitude, setGratitude] = useState("");
  const [history, setHistory] = useState<MoodEntry[]>([]);
  const [showMindfulness, setShowMindfulness] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get("/mood", { withCredentials: true });
        setHistory(
          res.data.map((entry: any) => ({
            result: entry.mood,
            tip: entry.tip,
            gratitude: entry.gratitude || "",
          }))
        );
      } catch (error) {
        console.error("Error fetching mood history:", error);
      }
    };
    fetchHistory();
  }, []);


  const handleAnswer = (score: number) => {
    const updated = [...answers, score];
    setAnswers(updated);
    if (questionIndex < questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      calculateMood(updated);
    }
    const questions = [
  "How have you been feeling physically this week?",
  "How are you feeling emotionally today?",
  "How satisfied are you with your sleep and rest lately?",
  "How do you feel about your work or academic progress?",
  "How connected do you feel to your friends and family recently?",
  "How overwhelmed or stressed have you felt lately?",
  "How confident do you feel about your recent actions or achievements?",
  "How well have you been taking care of yourself (self-care habits)?",
];

  };

  const calculateMood = async (finalAnswers: number[]) => {
    const avg = finalAnswers.reduce((a, b) => a + b, 0) / finalAnswers.length;

    let result = "";
    let tip = "";

    if (avg <= 2) {
      result = "Stressed or Overwhelmed 😟";
      tip = "Take a pause. Try breathing, short walk, or talk to someone.";
    } else if (avg <= 3) {
      result = "Neutral or Uncertain 😐";
      tip = "Try focusing on small wins and gentle self-care.";
    } else {
      result = "Happy or Calm 😊";
      tip = "You’re doing well! Keep nurturing these moments.";
    }

    setMood({ result, tip });
    setHistory((prev) => [{ result, tip, gratitude: "" }, ...prev]);

    try {
      await axios.post(
        "/mood",
        { mood: result, tip, score: avg, gratitude },
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Error saving mood:", error);
    }
  };

  const suggestions = {
    "Stressed or Overwhelmed 😟": [
      "5-minute breathing exercise",
      "Drink water & stretch",
      "Write down worries",
      "Listen to calm music",
    ],
    "Neutral or Uncertain 😐": [
      "Set one tiny goal for today",
      "Take a short walk outside",
      "Talk to a friend",
      "Spend time with a hobby",
    ],
    "Happy or Calm 😊": [
      "Capture this moment in your journal",
      "Share kindness with someone",
      "Celebrate your mood with music",
      "Plan something joyful",
    ],
  };

  return (
    <div className="min-h-screen bg-[#f8e8d5] p-6">

      <h1 className="text-3xl text-center font-bold text-[#98626f] mb-6">
        Mood Tracker
      </h1>

      {/* Survey or Result */}
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md mx-auto">
        {!mood ? (
          <>
            <h2 className="text-xl text-center text-[#98626f] mb-4">
              {questions[questionIndex]}
            </h2>

            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {[
                { label: "😟", score: 1 },
                { label: "😐", score: 2 },
                { label: "🙂", score: 3 },
                { label: "😊", score: 4 },
                { label: "😄", score: 5 },
              ].map(({ label, score }) => (
                <button
                  key={score}
                  className="w-20 h-20 bg-[#98626f] text-white rounded-lg text-3xl hover:scale-105 transition"
                  onClick={() => handleAnswer(score)}
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="text-center text-[#98626f]">
              {questionIndex + 1}/{questions.length}
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl text-center text-[#98626f] mb-2">
              {mood.result}
            </h2>
            <p className="text-center text-[#98626f] mb-4">{mood.tip}</p>

            {/* Gratitude Input */}
            <input
              type="text"
              placeholder="Write one thing you're grateful for ✨"
              value={gratitude}
              onChange={(e) => setGratitude(e.target.value)}
              className="w-full border p-2 rounded mb-4"
            />
            <button
              onClick={() => setGratitude("")}
              className="w-full bg-[#98626f] text-white py-2 rounded"
            >
              Save Gratitude
            </button>

            {/* Suggestions */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-[#98626f]">
                Suggested Activities:
              </h3>
              <ul className="mt-2 text-[#5a3d2b] list-disc ml-5">
                {suggestions[mood.result]?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Mindfulness */}
            <button
              onClick={() => setShowMindfulness((prev) => !prev)}
              className="mt-4 w-full bg-[#d3a59f] text-white py-2 rounded"
            >
              Take a Mindfulness Moment 🌿
            </button>

            {showMindfulness && (
              <p className="mt-4 text-center text-[#5a3d2b]">
                Breathe in 4 sec → Hold 2 sec → Breathe out 6 sec 🌬️
              </p>
            )}
          </>
        )}
      </div>

      {/* History */}
      {history.length > 0 && (
        <div className="bg-white p-6 mt-8 max-w-xl mx-auto rounded shadow">
          <h3 className="text-2xl text-[#98626f] font-semibold mb-4">
            Gratitude & Mood History
          </h3>
          {history.map((entry, idx) => (
            <div key={idx} className="p-4 border rounded mb-3 bg-[#fdf6ee]">
              <p className="font-bold text-[#98626f]">{entry.result}</p>
              <p className="text-sm text-[#5a3d2b]">{entry.tip}</p>
              {entry.gratitude && (
                <p className="text-xs text-[#98626f] mt-1">
                  🌼 Grateful For: {entry.gratitude}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MoodTracker;
