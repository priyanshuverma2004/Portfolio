import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full px-6 py-4 bg-black/30 backdrop-blur-sm z-50 font-[Poppins]">
      <div className="flex items-center justify-between max-w-6xl mx-auto">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 tracking-wide">
          PRIYANSHU VERMA
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-10 text-lg font-semibold text-white">
          {["About", "Projects", "Skills", "Experience", "Contact"].map(
            (item, i) => (
              <li key={i}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="transition duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500"
                >
                  {item}
                </a>
              </li>
            )
          )}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-2xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-16 left-0 w-full bg-black/30 backdrop-blur-sm transform transition-transform duration-300 ${
          menuOpen ? "translate-y-0 opacity-100" : "-translate-y-5 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center space-y-6 py-6 text-lg font-semibold text-white">
          <a href="#about" className="transition duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500">About</a>
          <a href="#projects" className="transition duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500">Projects</a>
          <a href="#skills" className="transition duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500">Skills</a>
          <a href="#experience" className="transition duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500">Experience</a>
          <a href="#contact" className="transition duration-300 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-cyan-400 hover:to-purple-500">Contact</a>
        </div>
      </div>
    </nav>
  );
}
