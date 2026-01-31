export default function Experience() {
    const experiences = [
      {
        role: "Self-Taught Front-End Developer & Founder",
        company: "Victor Web Studio",
        period: "2024–Present",
        bullets: [
          "Built 10+ responsive websites for small businesses and creators using React and Tailwind CSS.",
          "Reduced client bounce rates by 40% through performance optimization and UX improvements.",
          "Managed full project lifecycle: discovery, design, development, deployment, and maintenance."
        ],
        tech: ["React", "Tailwind", "Vite", "Framer Motion"]
      },
      {
        role: "Freelance Web Developer",
        company: "Upwork / Word-of-Mouth",
        period: "2022–2024",
        bullets: [
          "Converted Figma/Adobe XD designs into pixel-perfect, responsive websites.",
          "Collaborated with non-technical clients to translate business goals into digital experiences.",
          "Implemented Git version control and modular component architecture."
        ],
        tech: ["HTML/CSS", "JavaScript", "Git", "Netlify"]
      }
    ];
  
    return (
      <div className="px-6 md:px-12 py-20 max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold mb-12">
          <span className="text-gray-400">02.</span> Experience
        </h2>
        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx}>
              <div className="flex flex-col md:flex-row md:justify-between mb-2">
                <h3 className="text-xl font-bold text-gray-100">{exp.role}</h3>
                <span className="text-gray-400">{exp.period}</span>
              </div>
              <p className="text-gray-300 mb-3">{exp.company}</p>
              <ul className="list-disc list-inside text-gray-300 mb-4 space-y-1">
                {exp.bullets.map((bullet, i) => (
                  <li key={i}>{bullet}</li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span key={t} className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded font-mono">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }