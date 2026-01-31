interface Project {
  title: string;
  description: string;
  tech: string[];
  live: string;
  github?: string;
}

const projects: Project[] = [
    {
      title: "E-Commerce UI Clone",
      description: "A fully responsive e-commerce product page with cart functionality, built with React and Tailwind.",
      tech: ["React", "Tailwind", "Context API"],
      live: "https://nille.qodeinteractive.com/landing/",
    },
    {
      title: "Ornava Architecture",
      description: "Minimalist, high-performance portfolio template inspired by top designers. Dark mode only.",
      tech: ["Vite", "React", "Framer Motion", "Tailwind"],
      live: "https://69418db7354a2b3eba1f5c6e--stately-boba-88f619.netlify.app/",
    },
    {
      title: "Calimera - Multiple Restaurant & Bistro",
      description: "A modern day hotel booking website with a clean and responsive design.",
      tech: ["JavaScript", "HTML/CSS", "LocalStorage"],
      live: "https://demo.exptheme.com/calimera/",
    },
    {
      title: "Auctor Law Firm",
      description: "A modern day law firm website with a clean and responsive design.",
      tech: ["React", "GraphQL", "Tailwind"],
      live: "https://wpolive.com/html/auctor-live/index.html",
    }
  ];
  
  export default function Projects() {
    return (
      <div className="px-6 md:px-12 py-20 max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-12">
          <span className="text-gray-400">03.</span> Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:scale-[1.02] transition-transform duration-300"
            >
              <h3 className="text-xl font-bold text-gray-100 mb-2">{project.title}</h3>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded font-mono">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white underline"
                >
                  Live Demo
                </a>
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white underline"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }