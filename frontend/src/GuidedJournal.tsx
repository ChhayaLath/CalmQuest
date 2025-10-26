import { useState, useEffect } from "react";
import promptsData from "./prompts.json";

interface Prompt {
  id: number;
  text: string;
}

export default function GuidedJournal() {
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [response, setResponse] = useState("");
  const [favoriteMoment, setFavoriteMoment] = useState("");
  const [gratitude, setGratitude] = useState("");
  const [affirmation, setAffirmation] = useState("");
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/session", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.loggedIn) {
          setUsername(data.user.email);
        }
      } catch (err) {
        console.error("Error fetching session:", err);
      }
    };
    fetchUser();
  }, []);

  const handleSave = async () => {
    if (!selectedPrompt || !username) {
      alert("❌ User not authenticated or prompt not selected.");
      return;
    }

    const journalData = {
      promptId: selectedPrompt.id,
      promptText: selectedPrompt.text,
      response,
      favoriteMoment,
      gratitude,
      affirmation,
      username,
      date: new Date().toLocaleDateString(),
    };

    try {
      const res = await fetch("http://localhost:5000/api/guidedjournal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(journalData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Journal saved!");
        setResponse("");
        setFavoriteMoment("");
        setGratitude("");
        setAffirmation("");
        setSelectedPrompt(null);
      } else {
        alert(data.message || "❌ Something went wrong.");
      }
    } catch (error) {
      console.error("Error saving journal entry:", error);
      alert("❌ Error saving journal entry.");
    }
  };

  return (
    <div className="bg-[#fef4e8] p-4 flex flex-col items-center">
      <div className="w-full bg-[#fff6eb] border border-[#f5d7a7] shadow p-4">
        <div className="flex bg-[#DCBA85] h-20 w-screen items-center p-4 relative mb-4">
          <img src="./src/assets/logo.png" className="h-8 absolute left-4" />
          <h1 className="text-5xl font-extrabold text-[#A96B6C] w-full text-center">
            Guided Journal
          </h1>
        </div>

        {selectedPrompt ? (
          <>
            <p className="text-sm text-[#8b4a2b] font-semibold mb-2">
              {selectedPrompt.text}
            </p>
            <div className="bg-[#fbe9cc] p-4 rounded-md">
              <textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Your response..."
                className="w-full p-2 mb-2 rounded-md bg-white text-black"
              />
              <textarea
                value={favoriteMoment}
                onChange={(e) => setFavoriteMoment(e.target.value)}
                placeholder="Favorite Moment"
                className="w-full p-2 mb-2 rounded-md bg-white text-black"
              />
              <textarea
                value={gratitude}
                onChange={(e) => setGratitude(e.target.value)}
                placeholder="Gratitude"
                className="w-full p-2 mb-2 rounded-md bg-white text-black"
              />
              <textarea
                value={affirmation}
                onChange={(e) => setAffirmation(e.target.value)}
                placeholder="Affirmation"
                className="w-full p-2 mb-2 rounded-md bg-white text-black"
              />
            </div>
            <button
              onClick={handleSave}
              className="mt-4 px-4 py-2 bg-[#DCBA85] text-[#FFFFFF] rounded-md"
            >
              Save Journal
            </button>
          </>
        ) : (
          <div className="bg-[#fbe9cc] p-4 rounded-xl shadow">
            <h2 className="font-semibold mb-4">Choose Prompt</h2>
            <div className="space-y-2">
              {promptsData.map((prompt) => (
                <button
                  key={prompt.id}
                  className="bg-[#fcdba3] px-4 py-2 rounded hover:bg-[#fbc577] w-full text-left"
                  onClick={() => setSelectedPrompt(prompt)}
                >
                  {prompt.text}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
