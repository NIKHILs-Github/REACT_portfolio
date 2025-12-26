import { Code, Layout, Server, Database, Github, Linkedin, Mail } from 'lucide-react';

// --- Hero Section ---
export const Hero = () => (
  <section className="pt-32 pb-20 px-6 text-center">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
        Building digital <span className="text-blue-600">experiences</span> that matter.
      </h1>
      <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
        I'm a Frontend Developer specializing in React, building clean and performant web applications with a focus on user experience.
      </p>
      <div className="flex justify-center gap-4">
        <a href="#projects" className="bg-gray-900 text-white px-8 py-3 rounded-xl hover:bg-gray-800 transition">View Projects</a>
        <a href="#contact" className="border border-gray-200 px-8 py-3 rounded-xl hover:bg-gray-50 transition">Get in Touch</a>
      </div>
    </div>
  </section>
);

// --- Skills Section ---
export const Skills = () => {
  const skillSets = [
    { name: 'Frontend', icon: <Layout className="text-blue-600"/>, items: ['React', 'Tailwind CSS', 'TypeScript'] },
    { name: 'Backend', icon: <Server className="text-blue-600"/>, items: ['Node.js', 'Express', 'PostgreSQL'] },
    { name: 'Tools', icon: <Code className="text-blue-600"/>, items: ['Git', 'Vite', 'Docker', 'Vercel'] }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center">Technical Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {skillSets.map((set, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="mb-4">{set.icon}</div>
              <h3 className="text-xl font-bold mb-4">{set.name}</h3>
              <ul className="text-gray-600 space-y-2">
                {set.items.map(item => <li key={item}>• {item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Project Card Component ---
const ProjectCard = ({ title, desc, tags }) => (
  <div className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
    <div className="h-48 bg-gray-200 group-hover:bg-blue-50 transition-colors flex items-center justify-center">
      <Code size={48} className="text-gray-400 group-hover:text-blue-400" />
    </div>
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors">{title}</h3>
      <p className="text-gray-600 mb-4 text-sm">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-gray-100 text-gray-500 rounded">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// --- Projects Section ---
export const Projects = () => {
  const items = [
    { title: "SaaS Dashboard", desc: "Real-time analytics platform with data visualization.", tags: ["React", "Recharts", "Tailwind"] },
    { title: "E-Commerce Suite", desc: "Custom checkout flow and headless CMS integration.", tags: ["Next.js", "Stripe", "Sanity"] },
    { title: "Portfolio 2.0", desc: "Modern developer portfolio with light/dark modes.", tags: ["React", "Vite", "Framer Motion"] }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-center">Featured Work</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => <ProjectCard key={i} {...item} />)}
        </div>
      </div>
    </section>
  );
};