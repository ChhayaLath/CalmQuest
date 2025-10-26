import { Link } from "react-router-dom";

function Journal(){
  return (
    <div className="flex flex-col bg-[#F7EBD8] h-screen">
     
     <div className="flex bg-[#DCBA85] h-20 w-screen items-center p-4 relative">
  <img src="./src/assets/logo.png" className="h-8 absolute left-4" />
  <h1 className="text-5xl font-extrabold text-[#A96B6C] w-full text-center">Journal Hub</h1>
</div>



      <div className="bg-[#CB9C7D] p-6 rounded-lg shadow-lg text-center m-20 h-screen">
        <p className="text-3xl font-bold text-[#EFDBBB] m-10">
          What would you like to explore today?
        </p>
        <div className="flex space-x-32 justify-center mb-10">
          <Link to="/openjournal">
            <button className="bg-[#E1C292] text-[#A96B6C] text-2xl p-4 rounded-lg hover:bg-[#9F6244] font-semibold">
              Open Journal
            </button>
          </Link>
          <Link to="/guidedjournal">
            <button className="bg-[#E1C292] text-[#A96B6C] text-2xl p-4 rounded-lg hover:bg-[#9F6244] font-semibold">
              Guided Journal
            </button>
          </Link>
        </div>
        <Link to="/journalhistory">
        <button className="bg-[#E1C292] text-[#A96B6C] text-2xl p-4 rounded-lg mt-4 hover:bg-[#9F6244] font-semibold">
          Journal Archive
        </button>
        </Link>
      </div>

      <footer className="mt-8 bg-[#DCBA85] p-6 w-full">
  <div className="text-center">
    <p className="text-[#A96B6C] font-semibold text-lg mb-4">Our Features</p>
    <div className="flex justify-center items-start gap-16 text-[#F7EBDB]">
      <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
        <span>Mood tracker</span>
        <span>Playlist</span>
        <span>Books</span>
        <span>To-do list</span>
        <span>Journal Prompts</span>
        <span>Community Connect</span>
        <span>Ask CalmBot</span>
      </div>
    </div>
  </div>
  <div className="text-right mt-4 text-xs text-[#5C4033] pr-4">
    © CalmQuest 2025
  </div>
</footer>



    </div>
  );
};

export default Journal;
