import React, { useEffect, useState } from "react";

const JournalHistory: React.FC = () => {
  const [username, setUsername] = useState("");
  const [guidedEntries, setGuidedEntries] = useState<any[]>([]);
  const [openEntries, setOpenEntries] = useState<any[]>([]);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch("http://localhost:5000/api/auth/session", { credentials: "include" });
      const data = await res.json();
      if (res.ok) {
        setUsername(data.user.email);
      } else {
        alert("❌ User not authenticated.");
      }
    };
    fetchUser();
  }, []);

  useEffect(() => {
    if (!username) return;

    const fetchEntries = async () => {
      const res = await fetch("http://localhost:5000/journalhistory", { credentials: "include" });
      const data = await res.json();
      if (res.ok) {
        setGuidedEntries(data.guidedEntries);
        setOpenEntries(data.openEntries);
      } else {
        alert("❌ Failed to fetch journal history.");
      }
    };
    fetchEntries();
  }, [username]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-[#A96B6C]">Your Journal History</h2>
      
      {/* Guided Entries Section */}
      <h3 className="text-xl font-semibold mt-6 mb-2">🧘 Guided Entries</h3>
      {guidedEntries.length > 0 ? (
        guidedEntries.map((entry, index) => (
          <div key={index} className="mb-4 p-4 bg-[#fcdba3] rounded">
            <p className="font-semibold">{entry.promptText}</p>
            <p>✍️ {entry.response}</p>
            <p>❤️ {entry.favoriteMoment}</p>
            <p>🙏 {entry.gratitude}</p>
            <p>🌟 {entry.affirmation}</p>
            <p className="text-xs text-gray-600">{new Date(entry.date).toLocaleString()}</p>
          </div>
        ))
      ) : (
        <p>No guided journal entries found.</p>
      )}
      
      {/* Open Entries Section */}
      <h3 className="text-xl font-semibold mt-6 mb-2">📝 Open Journal Entries</h3>
      {openEntries.length > 0 ? (
        openEntries.map((entry, index) => (
          <div key={index} className="mb-4 p-4 bg-[#efdbbb] rounded">
            <p>{entry.entry || entry.content}</p>
            <p className="text-xs text-gray-600">{new Date(entry.date).toLocaleString()}</p>
          </div>
        ))
      ) : (
        <p>No open journal entries found.</p>
      )}
    </div>
  );
};

export default JournalHistory;
