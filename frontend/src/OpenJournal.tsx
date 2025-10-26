import { useEffect, useState } from "react";

export default function OpenJournal() {
  const [entry, setEntry] = useState("");
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsername = async () => {
      const res = await fetch("http://localhost:5000/getUser", {
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok) {
        setUsername(data.username);
      }
    };
    fetchUsername();
  }, []);

  const handleSave = async () => {
    if (!entry || !username) {
      alert("Please write an entry and make sure you are logged in.");
      return;
    }

    const journalData = {
      username,
      content: entry,
      date: new Date().toLocaleDateString("en-GB"),
    };

    try {
      const res = await fetch("http://localhost:5000/openjournal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(journalData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("✅ Journal entry saved!");
        setEntry("");
      } else {
        alert(data.message || " Something went wrong.");
      }
    } catch (error) {
      alert(" Error saving journal entry.");
    }
  };

  return (
    <div className="bg-[#fef4e8] p-4 flex flex-col items-center">
      <div className="w-full bg-[#fff6eb] border border-[#f5d7a7] shadow p-4">
        <div className="flex bg-[#DCBA85] h-20 w-screen items-center p-4 relative mb-4">
          <img src="./src/assets/logo.png" className="h-8 absolute left-4" />
          <h1 className="text-5xl font-extrabold text-[#A96B6C] w-full text-center">
            Open Journal
          </h1>
        </div>

        <div className="bg-[#fbe9cc] p-4 rounded-md mb-4">
          <textarea
            value={entry}
            onChange={(e) => setEntry(e.target.value)}
            placeholder="Write your thoughts..."
            className="w-full p-2 mb-2 rounded-md bg-white text-black"
          />
          <button
            onClick={handleSave}
            className="mt-4 px-4 py-2 bg-[#DCBA85] text-[#FFFFFF] rounded-md"
          >
            Save Entry
          </button>
        </div>
      </div>
    </div>
  );
}
