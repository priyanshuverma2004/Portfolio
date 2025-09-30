export default function ProjectCard({ title, image, description, link }) {
  return (
    <div className="bg-neutral-900/80 rounded-xl overflow-hidden shadow-lg border border-white/10 hover:scale-105 transform transition duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-2xl font-semibold text-cyan-400">{title}</h3>
        <p className="mt-3 text-neutral-300">{description}</p>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm text-purple-400 hover:underline"
        >
          View Project →
        </a>
      </div>
    </div>
  );
}
