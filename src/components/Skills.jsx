import React from "react";
import {
  FaHtml5, FaCss3Alt, FaReact, FaJs, FaNodeJs, FaGit
} from "react-icons/fa";
import {
  SiTypescript, SiTailwindcss, SiWordpress, SiMongodb, SiFramer,
  SiMysql, SiPostman, SiNextdotjs, SiExpress, SiVite, SiPinterest, SiRedux
} from "react-icons/si";

const skills = [
  { name: "HTML", icon: FaHtml5, color: "text-orange-500" },
  { name: "CSS", icon: FaCss3Alt, color: "text-blue-500" },
  { name: "JavaScript", icon: FaJs, color: "text-yellow-400" },
  { name: "React", icon: FaReact, color: "text-cyan-400" },
  { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
  { name: "Tailwind", icon: SiTailwindcss, color: "text-sky-400" },
  { name: "WordPress", icon: SiWordpress, color: "text-blue-700" },
  { name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
  { name: "Node.js", icon: FaNodeJs, color: "text-green-400" },
  { name: "Framer", icon: SiFramer, color: "text-purple-400" },
  { name: "MySQL", icon: SiMysql, color: "text-blue-500" },
  { name: "GitHub", icon: FaGit, color: "text-orange-500" },
  { name: "Git", icon: FaGit, color: "text-orange-600" },
  { name: "Postman", icon: SiPostman, color: "text-orange-400" },
  { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
  { name: "Express", icon: SiExpress, color: "text-white" },
  { name: "Vite", icon: SiVite, color: "text-purple-400" },
  { name: "Pinterest", icon: SiPinterest, color: "text-red-500" },
  { name: "Redux", icon: SiRedux, color: "text-purple-600" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 px-6 text-center">
      <h2 className="text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
        Skills
      </h2>
      <p className="text-neutral-400 mb-16">Technologies I work with</p>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-12 justify-items-center">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <div
              key={i}
              className="relative w-28 h-28 rounded-full bg-neutral-900/80 border border-white/20 shadow-lg flex items-center justify-center hover:scale-125 hover:shadow-cyan-400/50 transition-transform"
              style={{
                animation: `spinY ${8 + (i % 5)}s linear infinite`,
              }}
            >
              {/* Icon stays fixed in 2D space */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Icon className={`${skill.color} text-4xl`} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
