import React from "react";

export default function Education() {
  const educationData = [
    {
      degree: "Bachelor of Technology (B.Tech)",
      field: "Computer Science & Engineering",
      college: "Oriental Institute of Science and Technology, Bhopal",
      cgpa: "8.07 CGPA",
      year: "2021 - 2025",
    },
    {
      degree: "Higher Secondary (12th)",
      field: "Science",
      school: "Sant Chavara National Academy, Chhindwara",
      percentage: "91.8%",
      year: "2020 - 2021",
    },
    {
      degree: "Secondary (10th)",
      field: " ",
      school: "Gyan Sagar Public School, Chhindwara",
      percentage: "84.8%",
      year: "2018 - 2019",
    },
  ];

  return (
    <section
      id="education"
      className="py-32 px-6 bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white relative overflow-hidden"
    >
      {/* Background Glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-400/30 rounded-full blur-3xl animate-pulse-slow"></div>

      <div className="max-w-5xl mx-auto text-center mb-16 relative z-10">
        <h2 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500 animate-float">
          My Education
        </h2>
        <p className="mt-4 text-neutral-300 text-lg">
          Here's a journey of my academic achievements and milestones.
        </p>
      </div>

      {/* Desktop Timeline */}
      <div
        className="
          relative max-w-4xl mx-auto
          before:content-[''] before:absolute before:w-1 before:bg-gradient-to-b before:from-cyan-400 before:to-purple-500 before:top-0 before:bottom-0 before:left-1/2
          hidden md:block
        "
      >
        {educationData.map((edu, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={index}
              className={`mb-16 w-full flex ${
                isLeft ? "justify-start" : "justify-end"
              } relative`}
            >
              <div className="w-5/12 p-8 bg-gray-800 bg-opacity-70 backdrop-blur-md rounded-2xl shadow-2xl hover:scale-105 hover:shadow-purple-500/50 transition-transform duration-500 relative z-10 border-l-4 border-cyan-400">
                {/* Timeline Dot */}
                <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full border-2 border-black shadow-lg"></span>

                {/* Card Content */}
                <h3
                  className="text-2xl font-bold mb-2 text-transparent bg-clip-text 
                             bg-gradient-to-r from-cyan-400 to-purple-500 
                             drop-shadow-[0_0_10px_rgba(34,211,238,0.7)] animate-float"
                >
                  {edu.degree}
                </h3>
                <p className="text-purple-400 mb-1">
                  {edu.field || edu.school}
                </p>
                <p className="text-neutral-300 mb-1">
                  {edu.college || edu.school}
                </p>
                {edu.cgpa && <p className="text-yellow-400">CGPA: {edu.cgpa}</p>}
                {edu.percentage && (
                  <p className="text-yellow-400">Percentage: {edu.percentage}</p>
                )}
                <p className="text-cyan-300 mt-2 font-semibold">{edu.year}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile View (Stacked layout, no lines) */}
      <div className="md:hidden space-y-8 max-w-xl mx-auto relative z-10">
        {educationData.map((edu, index) => (
          <div
            key={index}
            className="p-6 bg-gray-800 bg-opacity-70 backdrop-blur-md rounded-xl shadow-lg border-l-4 border-cyan-400"
          >
            <h3
              className="text-xl font-bold mb-2 text-transparent bg-clip-text 
                         bg-gradient-to-r from-cyan-400 to-purple-500 
                         drop-shadow-[0_0_10px_rgba(34,211,238,0.7)] animate-float"
            >
              {edu.degree}
            </h3>
            <p className="text-purple-400 mb-1">{edu.field || edu.school}</p>
            <p className="text-neutral-300 mb-1">{edu.college || edu.school}</p>
            {edu.cgpa && <p className="text-yellow-400">CGPA: {edu.cgpa}</p>}
            {edu.percentage && (
              <p className="text-yellow-400">Percentage: {edu.percentage}</p>
            )}
            <p className="text-cyan-300 mt-2 font-semibold">{edu.year}</p>
          </div>
        ))}
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.4;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
