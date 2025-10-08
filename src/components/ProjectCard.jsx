import React from "react";

export default function ProjectCard({ title, image, description, link, index }) {
  return (
    <div
      className="relative bg-neutral-900/80 rounded-xl overflow-hidden shadow-lg border border-white/10 
                 transform transition duration-300 hover:scale-105 hover:shadow-blue-500/30 group"
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      {/* Title Above Image */}
      <h3
        className="text-2xl font-extrabold text-transparent bg-clip-text 
                   bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-500
                   drop-shadow-[0_0_15px_rgba(59,130,246,0.9)] 
                   text-center mt-4"
      >
        {title}
      </h3>

      {/* Image */}
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover opacity-80 group-hover:opacity-100 transition mt-2"
      />

      {/* Card Content */}
      <div className="p-6 text-center">
        <p className="mt-3 text-neutral-300">{description}</p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.9)]"
        >
          View Project →
        </a>
      </div>
    </div>
  );
}
