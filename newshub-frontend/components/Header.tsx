"use client";
import { useState } from "react";

export default function Header() {
  const [dark, setDark] = useState(false);

  return (
    <header className={`sticky top-0 z-50 flex justify-between items-center p-4 ${dark ? "bg-gray-900 text-white" : "bg-white text-black"} shadow`}>
      <div className="text-2xl font-bold">📰 NewsHub</div>

      <nav className="hidden md:flex space-x-4">
        {["Politics","World","Business","Tech","Sports","Entertainment","Opinion"].map((cat) => (
          <a key={cat} href="#" className="hover:text-gray-500">{cat}</a>
        ))}
      </nav>

      <div className="flex items-center space-x-2">
        <input type="text" placeholder="Search..." className="px-2 py-1 border rounded"/>
        <button
          className="px-2 py-1 border rounded"
          onClick={() => setDark(!dark)}
        >
          {dark ? "🌞" : "🌙"}
        </button>
      </div>
    </header>
  );
}
