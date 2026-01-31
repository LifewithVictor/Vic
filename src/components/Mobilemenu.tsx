function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const navItems = [
  { id: 'about', label: 'About', number: '01.' },
  { id: 'experience', label: 'Experience', number: '02.' },
  { id: 'projects', label: 'Projects', number: '03.' },
  { id: 'contact', label: 'Contact', number: '04.' },
];

interface MobileMenuProps {
  onClose: () => void;
}

export default function MobileMenu({ onClose }: MobileMenuProps) {
  const handleNavClick = (id: string) => {
    scrollToSection(id);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col p-6">
      <nav className="mt-12 space-y-6">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => handleNavClick(item.id)}
            className="block text-gray-400 hover:text-white text-2xl text-left"
          >
            {item.number} {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto flex space-x-6 text-gray-500">
        {['G', 'L', 'X', '@'].map((icon, i) => (
          <span key={i} className="text-xl font-mono">{icon}</span>
        ))}
      </div>
    </div>
  );
}