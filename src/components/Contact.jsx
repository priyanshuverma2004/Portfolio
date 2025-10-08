import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  const contacts = [
    {
      type: "Email",
      icon: FaEnvelope,
      link: "mailto:vermapriyanshu072@gmail.com",
      value: "vermapriyanshu072@gmail.com",
      color: "hover:shadow-cyan-400/50",
    },
    {
      type: "LinkedIn",
      icon: FaLinkedin,
      link: "https://www.linkedin.com/in/priyanshu-verma-123895291/",
      value: "Priyanshu verma",
      color: "hover:shadow-purple-400/50",
    },
    {
      type: "GitHub",
      icon: FaGithub,
      link: "https://github.com/priyanshuverma2004",
      value: "Priyanshu Verma",
      color: "hover:shadow-cyan-400/50",
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-32 px-6 text-center max-w-6xl mx-auto overflow-hidden rounded-xl animate-float-slower"
    >
      {/* Sleek Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r 
                      from-neutral-900 via-cyan-700 to-purple-900
                      opacity-30 -z-10 rounded-xl animate-gradient"></div>

      {/* Floating Glow Orbs */}
      <div className="absolute w-72 h-72 bg-cyan-600/20 rounded-full blur-3xl top-[-5rem] left-[-5rem] animate-float-slow"></div>
      <div className="absolute w-64 h-64 bg-purple-700/20 rounded-full blur-3xl top-[10rem] right-[-8rem] animate-float-slower"></div>
      <div className="absolute w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl bottom-[-6rem] left-[-10rem] animate-float-slow"></div>
      <div className="absolute w-60 h-60 bg-cyan-500/20 rounded-full blur-3xl bottom-[8rem] right-[-6rem] animate-float-slower"></div>

      {/* Section Title */}
      <h2 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 animate-fadeIn">
        Contact Me
      </h2>
      <p className="text-neutral-300 mb-12 animate-fadeIn">
        Let’s connect! Whether it’s about work, collaboration, or just a chat.
      </p>

      {/* Contact Circles */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 justify-items-center">
        {contacts.map((contact, i) => {
          const Icon = contact.icon;
          return (
            <a
              key={i}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`
                relative flex flex-col items-center justify-center
                w-60 h-60 p-4 rounded-full bg-neutral-900/80 backdrop-blur-md border border-white/20 shadow-lg
                transition-transform transform hover:scale-110 hover:rotate-3 hover:shadow-2xl
                animate-bobble${(i % 5) + 1}
              `}
            >
              <Icon className="text-7xl mb-3 text-white" />
              <span className="text-xl font-semibold text-neutral-200">{contact.type}</span>
              <span className="text-sm text-neutral-400 mt-1 break-words">{contact.value}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
