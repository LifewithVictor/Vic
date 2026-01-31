function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const navItems = [
  { id: 'about', label: 'About', number: '01.' },
  { id: 'experience', label: 'Experience', number: '02.' },
  { id: 'projects', label: 'Projects', number: '03.' },
  { id: 'contact', label: 'Contact', number: '04.' },
];

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/yourusername', icon: 'G' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/yourprofile', icon: 'L' },
  { name: 'X', url: 'https://x.com/yourhandle', icon: 'X' },
  { name: 'Email', url: 'mailto:you@email.com', icon: '@' },
];

interface SidebarProps {
  activeSection: string;
}

export default function Sidebar({ activeSection }: SidebarProps) {
  return (
    <aside className="fixed top-0 left-0 w-1/4 h-screen bg-black border-r border-gray-800 p-8 flex flex-col justify-between z-40">
      <div>
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="text-2xl font-bold cursor-pointer mb-16 block text-left"
        >
          Victor
        </button>

        <nav className="space-y-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className={`flex items-center text-gray-400 hover:text-white transition-colors cursor-pointer w-full text-left ${
                activeSection === item.id ? 'text-white' : ''
              }`}
            >
              <span className="mr-3">{item.number}</span>
              <span>{item.label}</span>
              {activeSection === item.id && (
                <span className="ml-2 w-1 h-5 bg-gray-300 rounded-full shrink-0" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex space-x-4">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 hover:text-gray-200 text-xl font-mono transition-colors"
            aria-label={link.name}
          >
            {link.icon}
          </a>
        ))}
      </div>
    </aside>
  );
}