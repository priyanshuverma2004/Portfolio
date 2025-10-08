import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Travelling website",
    image: "/travel.png",
    description: "A travelling website for Pathfy",
    link: "https://github.com/priyanshuverma2004/PathFy"
  },
  
  {
    title: "Blog Website",
    image: "/bolg.png",
    description: "A blogging platform with dynamic content and user-friendly UI.",
    link: "https://github.com/priyanshuverma2004/blog"
  },
  {
    title: "Youtube Backend",
    image: "/backend.png",
    description: "A backend of video uploading platform.",
    link: "https://github.com/priyanshuverma2004/Video-upload-backend"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent pb-4 bg-gradient-to-r from-cyan-400 to-purple-500">
        Projects
      </h2>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} index={index} />
        ))}
      </div>
    </section>
  );
}
