"use client";

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-900 border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-white text-lg font-semibold">
          
        </h1>
        

        <button className="bg-yellow-400 text-black px-4 py-1.5 rounded-md font-medium hover:bg-yellow-300 transition">
          Login
        </button>
      </div>
    </nav>
  );
}