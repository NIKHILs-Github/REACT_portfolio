const ProjectCard = ({ title, desc, tags }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600 mb-4">{desc}</p>
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 text-sm rounded-full">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const Projects = () => {
  const projects = [
    { title: "E-Commerce App", desc: "A full-stack store with Stripe integration.", tags: ["React", "Node", "Tailwind"] },
    { title: "Task Manager", desc: "Productivity tool with drag-and-drop features.", tags: ["Firebase", "React", "Dnd-Kit"] },
    { title: "AI Image Gen", desc: "Using OpenAI API to generate art from text.", tags: ["Next.js", "OpenAI", "CSS"] },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50/50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
        </div>
      </div>
    </section>
  );
};

export default Projects;