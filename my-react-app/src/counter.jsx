import { useState } from "react";

function Tallycounter() {
  const [count, setcount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const add = () => setcount(count + 1);
  const substract = () => setcount(count - 1);
  
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`flex flex-col justify-center items-center h-[89.7vh] transition-colors duration-300 ${
      darkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
    }`}>
      
      <button 
        onClick={toggleTheme} 
        className="absolute lg:top-5 top-20 lg:right-5 p-2 rounded-full border border-gray-400 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-400"
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div className="flex items-center gap-6">
        <button 
          onClick={substract} 
          className={`text-2xl px-4 py-2 rounded font-bold ${
            darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          -
        </button>
        
        <div className="text-4xl font-bold min-w-[60px] text-center">{count}</div>
        
        <button 
          onClick={add} 
          className={`text-2xl px-4 py-2 rounded font-bold ${
            darkMode ? "bg-gray-800 hover:bg-gray-700" : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default Tallycounter;
