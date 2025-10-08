import React from "react";
import aboutGraphic from "../assets/avatar_clean.png";
import { FaReact, FaNodeJs, FaJs, FaDatabase, FaGitAlt } from "react-icons/fa"; // Skill icons

export default function About() {
  // Array of skill icons with position offsets
  const skillIcons = [
    { icon: <FaReact className="text-cyan-400 w-8 h-8" />, style: { top: "-10%", left: "50%" } },
    { icon: <FaNodeJs className="text-green-500 w-8 h-8" />, style: { top: "20%", left: "-15%" } },
    { icon: <FaJs className="text-yellow-400 w-8 h-8" />, style: { top: "70%", left: "10%" } },
    { icon: <FaDatabase className="text-purple-400 w-8 h-8" />, style: { top: "10%", right: "-10%" } },
    { icon: <FaGitAlt className="text-red-500 w-8 h-8" />, style: { bottom: "-10%", left: "50%" } },
  ];

  return (
    <section
      id="about"
      className="relative py-32 px-6 flex flex-col md:flex-row items-center justify-center max-w-6xl mx-auto gap-12"
    >
      {/* Left Side: Text */}
      <div className="flex-1 text-center md:text-left animate-fadeIn">
        <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
          About Me
        </h2>
        <p className="text-neutral-300 mb-4 leading-relaxed text-lg md:text-xl">
          Hello! I’m <span className="font-semibold text-cyan-400">Priyanshu Verma</span>, a passionate Full Stack Developer specializing in the{" "}
          <span className="font-semibold text-purple-400">MERN stack</span>. I thrive on turning complex problems into elegant solutions and love creating web applications that are not only functional but also visually appealing.
        </p>
        <p className="text-neutral-300 mb-4 leading-relaxed text-lg md:text-xl">
          Over the years, I’ve gained experience working on diverse projects—from e-commerce platforms to interactive Travelling website <span className="font-semibold text-cyan-400">React</span>, <span className="font-semibold text-purple-400">Node.js</span>, <span className="font-semibold text-green-400">MongoDB</span>, and <span className="font-semibold text-yellow-400">JavaScript</span> to build scalable, user-friendly applications.
        </p>
        <p className="text-neutral-300 leading-relaxed text-lg md:text-xl">
          I’m always eager to learn new technologies, explore creative solutions, and contribute to open-source communities. Let’s build something amazing together!
        </p>
      </div>

      {/* Right Side: Graphic/Image with floating skill icons */}
      <div className="flex-1 flex justify-center md:justify-end relative animate-float-slower">
        <div className="relative w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500/20 shadow-2xl flex items-center justify-center">
          <img src={aboutGraphic} alt="About Graphic" className="w-220 h-220 object-contain rounded-full animate-float" />

          {/* Skill Icons */}
          {skillIcons.map((skill, index) => (
            <div
              key={index}
              className="absolute animate-float-skill"
              style={skill.style}
            >
              {skill.icon}
            </div>
          ))}
        </div>
      </div>

      {/* Floating animation keyframes */}
      <style jsx>{`
        @keyframes float-skill {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(10deg); }
        }
        .animate-float-skill {
          animation: float-skill 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
