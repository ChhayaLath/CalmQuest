import React, { useState, useRef, useEffect } from 'react';

type Message = { 
  sender: 'user' | 'Calmbot'; 
  text: string; 
};

const Calmbot: React.FC = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'Calmbot', text: "Hi, I'm CalmBot. How can I support you today?" }
  ]);
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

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

  // Auto scroll to bottom whenever messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

 const sendMessage = async () => {
  if (!input.trim()) return;

  const userMessage = input.trim();
  setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
  setInput('');
  setLoading(true);

  try {
    const response = await fetch("http://localhost:5000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: userMessage }),
      credentials: "include"
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Server error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    setMessages(prev => [...prev, { sender: 'Calmbot', text: data.reply }]);
  } catch (err) {
    console.error("Chat error:", err);
    setMessages(prev => [...prev, { sender: 'Calmbot', text: "I'm having trouble connecting. Please try again." }]);
  } finally {
    setLoading(false);
  }
};


  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF8ED] flex flex-col">
      {/* Header */}
      <div className="flex bg-[#DCBA85] h-20 w-full items-center p-4 relative mb-4">
        <img src="/logo.png" className="h-8 absolute left-4" alt="Logo" />
        <h1 className="text-5xl font-extrabold text-[#A96B6C] w-full text-center">
          CalmBot Chat
        </h1>
      </div>

      {/* Messages */}
      <div className="flex-grow flex flex-col p-6 gap-4 overflow-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`
              px-4 py-2 rounded-xl text-white text-sm whitespace-pre-wrap break-words
              ${msg.sender === 'Calmbot' 
                ? 'bg-[#C58C75] self-start max-w-[66%]' 
                : 'bg-[#A96B6C] self-end max-w-[66%]'}
            `}
          >
            {msg.text}
          </div>
        ))}
        {loading && (
          <div className="px-4 py-2 rounded-xl text-white text-sm bg-[#C58C75] self-start max-w-[66%]">
            CalmBot is typing...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 p-4">
        <input
          type="text"
          placeholder="Share your thoughts..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 border border-[#DCBA85] p-2 rounded"
        />
        <button
          onClick={sendMessage}
          className="bg-[#C58C75] text-white px-4 py-2 rounded"
          disabled={loading}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Calmbot;
