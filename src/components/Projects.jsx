import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Bag Selling Website",
    image: "/assets/bag.jpg",
    description: "An e-commerce platform for bags, built with React & Tailwind.",
    link: "https://github.com/yourusername/bag-website"
  },
  {
    title: "Blog Website",
    image: "/assets/blog.jpg",
    description: "A blogging platform with dynamic content and user-friendly UI.",
    link: "https://github.com/yourusername/blog-website"
  },
  {
    title: "React Project",
    image: "/assets/react.jpg",
    description: "A custom React application showcasing advanced components.",
    link: "https://github.com/yourusername/react-project"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500">
        Projects
      </h2>
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </section>
  );
}
