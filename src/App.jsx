import React, { useState } from 'react';
import { 
  Menu, X, Github, Linkedin, Mail, Code, 
  Layout, Server, ExternalLink, ChevronRight, Terminal
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full bg-[#0a0a0a]/80 backdrop-blur-md z-50 border-b border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#" className="text-2xl font-black tracking-tighter text-blue-500">
          NIKHIL<span className="text-white">.DEV</span>
        </a>
        
        <div className="hidden md:flex space-x-10 items-center">
          {links.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-semibold text-gray-400 hover:text-blue-400 transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-500 transition shadow-lg shadow-blue-900/20">
            Let's Talk
          </a>
        </div>

        <button className="md:hidden p-2 text-gray-400" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#0f0f0f] border-b border-white/10 p-6 space-y-4 shadow-2xl">
          {links.map(link => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block text-lg font-medium text-gray-300">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const ProjectCard = ({ title, desc, tags }) => (
  <div className="group bg-[#111111] rounded-3xl border border-white/5 p-2 hover:border-blue-500/30 transition-all duration-500">
    <div className="aspect-video bg-[#1a1a1a] rounded-2xl mb-6 flex items-center justify-center group-hover:bg-blue-950/20 transition-colors overflow-hidden">
      <Terminal size={40} className="text-gray-700 group-hover:text-blue-500 transition-transform group-hover:scale-110" />
    </div>
    <div className="px-4 pb-4">
      <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
        {title} <ExternalLink size={18} className="text-gray-500" />
      </h3>
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <span key={tag} className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 bg-white/5 text-blue-400 rounded-lg border border-white/5">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-100 selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section id="about" className="pt-44 pb-32 px-6 relative overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10"></div>
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-blue-400 bg-blue-400/10 rounded-full border border-blue-400/20">
            OPEN FOR OPPORTUNITIES
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-white">
            Hi, I'm <span className="text-blue-500">Nikhil</span>.
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            I build robust backend systems and pixel-perfect frontends. Digital craftsmanship at its finest.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#projects" className="bg-white text-black px-10 py-4 rounded-2xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2">
              Explore Projects <ChevronRight size={20} />
            </a>
            <a href="#contact" className="border border-white/10 px-10 py-4 rounded-2xl font-bold hover:bg-white/5 transition-all">
              Contact
            </a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-[#0f0f0f]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-white mb-4">Core Stack</h2>
            <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Frontend", icon: <Layout />, list: ["React.js", "Tailwind CSS", "Framer Motion"] },
              { title: "Backend", icon: <Server />, list: ["Node.js", "PostgreSQL", "Redis"] },
              { title: "DevOps", icon: <Code />, list: ["Docker", "AWS", "GitHub Actions"] }
            ].map((skill, i) => (
              <div key={i} className="bg-[#141414] p-10 rounded-[2.5rem] border border-white/5 hover:border-blue-500/20 transition-colors">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
                  {skill.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{skill.title}</h3>
                <div className="space-y-3 text-gray-400">
                  {skill.list.map(item => (
                    <div key={item} className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 text-white">
            <h2 className="text-4xl font-black mb-4">Latest Projects</h2>
            <p className="text-gray-500 italic">Built with performance and scalability in mind.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <ProjectCard title="Cloud Storage" desc="Secure file management system with end-to-end encryption." tags={["Node.js", "AWS S3"]} />
            <ProjectCard title="Crypto Tracker" desc="Real-time market analytics using WebSockets." tags={["React", "D3.js"]} />
            <ProjectCard title="Social Engine" desc="Scalable social media architecture for developers." tags={["TypeScript", "GraphQL"]} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-blue-600 mx-4 mb-4 rounded-[3rem] text-white text-center relative overflow-hidden shadow-2xl shadow-blue-600/20">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-5xl md:text-6xl font-black mb-8">Have a big idea?</h2>
          <p className="text-blue-100 text-xl mb-12">I'm always looking for interesting projects and teams to join.</p>
          <a href="mailto:nikhil@example.com" className="inline-flex items-center gap-3 bg-white text-blue-600 text-xl font-bold py-5 px-12 rounded-full transition-transform hover:scale-105 active:scale-95">
            <Mail /> Get In Touch
          </a>
          <div className="flex justify-center gap-8 mt-16">
            <a href="#" className="text-blue-200 hover:text-white transition-colors"><Github size={28} /></a>
            <a href="#" className="text-blue-200 hover:text-white transition-colors"><Linkedin size={28} /></a>
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
      </section>

      <footer className="py-12 text-center text-gray-600 text-sm tracking-widest uppercase">
        <p>© {new Date().getFullYear()} Nikhil — Built with React</p>
      </footer>
    </div>
  );
}