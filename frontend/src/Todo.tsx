import React, { useEffect, useState } from "react";

interface Task {
  _id: string;
  text: string;
  isUrgent: boolean;
  completed: boolean;
}

const Todo: React.FC = () => {
  const [taskText, setTaskText] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  // Fetch tasks on mount
  useEffect(() => {
    fetch("http://localhost:5000/api/tasks", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        const activeTasks = data.filter((task: Task) => !task.completed);
        setTasks(activeTasks);
      })
      .catch((err) => console.error("Error fetching tasks:", err));
  }, []);

  const addTask = () => {
  if (taskText.trim() === "") return;

  fetch("http://localhost:5000/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ text: taskText, isUrgent }), // ❌ removed username
  })
    .then((res) => res.json())
    .then((newTask) => {
      if (newTask && newTask._id) {
        setTasks((prev) => [...prev, newTask]); // show instantly
      }
      setTaskText("");
      setIsUrgent(false);
    })
    .catch((err) => console.error("Error adding task:", err));
};


  // Mark task as complete
  const markComplete = (id: string) => {
    fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ completed: true }),
    })
      .then(() => {
        setTasks((prev) => prev.filter((task) => task._id !== id));
      })
      .catch((err) => console.error("Error marking task complete:", err));
  };

  const urgentTasks = tasks.filter((task) => task.isUrgent);
  const regularTasks = tasks.filter((task) => !task.isUrgent);

  return (
    <div className="flex flex-col min-h-screen w-full bg-[#F7EBD8]">
      {/* Header */}
      <header className="flex items-center justify-center bg-[#DCBA85] h-20 w-full relative shadow-md">
        <img src="./src/assets/logo.png" className="h-8 absolute left-4" />
        <h1 className="text-4xl font-bold text-[#A96B6C]">Task Station</h1>
      </header>

      {/* Main */}
      <main className="flex-grow flex flex-col p-6 gap-6 max-w-7xl mx-auto w-full">
        {/* Add Task Box */}
        <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center justify-center gap-4 border border-[#EAD7B7]">
          <h2 className="text-2xl font-semibold text-[#A96B6C]">
            Add a New Task
          </h2>
          <input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Enter your task here..."
            className="w-full md:w-2/3 p-3 border border-[#DCBA85] text-[#A96B6C] rounded-md focus:outline-none"
          />
          <div className="flex gap-4 items-center">
            <label className="flex items-center gap-2 text-sm text-black">
              <input
                type="checkbox"
                checked={isUrgent}
                onChange={() => setIsUrgent(!isUrgent)}
              />
              Urgent
            </label>
            <label className="flex items-center gap-2 text-sm text-black">
              <input
                type="checkbox"
                checked={!isUrgent && taskText !== ""}
                onChange={() => setIsUrgent(false)}
              />
              Not Urgent
            </label>
          </div>
          <button
            onClick={addTask}
            className="bg-[#C58C75] hover:bg-[#b57163] text-white px-6 py-2 rounded-md shadow-sm"
          >
            Enter
          </button>
        </div>

        {/* Task Lists */}
        <div className="grid md:grid-cols-3 gap-6 flex-grow">
          {/* Regular Tasks */}
          <div className="bg-[#F7DDB2] p-4 rounded-xl shadow-md border border-[#EAD7B7] overflow-auto">
            <h3 className="text-[#A96B6C] font-bold text-lg mb-2 border-b border-[#DCBA85] pb-1">
              Your Tasks
            </h3>
            <ul className="space-y-2 text-gray-700 text-sm">
              {regularTasks.map((task) => (
                <li
                  key={task._id}
                  className="flex justify-between items-center"
                >
                  • {task.text}
                  <button onClick={() => markComplete(task._id)}>✅</button>
                </li>
              ))}
            </ul>
          </div>

          {/* Motivation Box */}
          <div className="bg-[#FFF8ED] p-4 rounded-xl shadow-md border border-[#EAD7B7] text-center flex flex-col justify-center">
            <h4 className="text-[#A96B6C] font-bold text-lg mb-2">
              Daily Boost 💡
            </h4>
            <p className="italic text-[#5C4033] text-sm">
              "The secret of getting ahead is getting started."
            </p>
            <p className="mt-4 text-xs text-[#8A6D46]">
              Try to complete 1 urgent task before anything else.
            </p>
          </div>

          {/* Urgent Tasks */}
          <div className="bg-[#F7DDB2] p-4 rounded-xl shadow-md border border-[#EAD7B7] overflow-auto">
            <h3 className="text-[#A96B6C] font-bold text-lg mb-2 border-b border-[#DCBA85] pb-1">
              Do It Now!!!
            </h3>
            <ul className="list-decimal list-inside text-gray-800 text-sm space-y-1">
              {urgentTasks.map((task) => (
                <li
                  key={task._id}
                  className="flex justify-between items-center"
                >
                  {task.text}
                  <button onClick={() => markComplete(task._id)}>✅</button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#DCBA85] py-6 text-center text-[#F7EBD8] text-sm shadow-inner">
        <h5 className="text-[#A96B6C] font-bold text-lg">Our Features</h5>
        <p className="font-semibold mt-2">
          Mood Tracker | Books | Journal Prompts | Ask CalmBot | Playlist |
          To-do List | Community Connect
        </p>
        <div className="text-right mt-2 text-xs text-[#5C4033] pr-4">
          © CalmQuest 2025
        </div>
      </footer>
    </div>
  );
};

export default Todo;
