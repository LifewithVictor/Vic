function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Hero() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-6 md:px-12 max-w-6xl mx-auto">
      <p className="text-gray-400 mb-2">Hi, my name is</p>
      <h1 className="text-6xl md:text-8xl font-bold mb-6">Victor</h1>
      <h2 className="text-4xl md:text-6xl text-gray-300 mb-8 max-w-4xl">
        I build clean, responsive, modern front-end websites from scratch.
      </h2>
      <p className="text-gray-300 mb-10 max-w-2xl">
        From late-night coding sessions to launching my own web business—every line of code is a step toward helping others shine online.
      </p>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('projects')}
          className="px-8 py-3 border border-gray-600 text-gray-300 hover:bg-gray-800 transition-colors cursor-pointer w-fit"
        >
          View Projects
        </button>
        <button
          type="button"
          onClick={() => scrollToSection('contact')}
          className="px-8 py-3 border border-gray-600 text-gray-300 hover:bg-gray-800 transition-colors cursor-pointer w-fit"
        >
          Get in Touch
        </button>
      </div>
    </div>
  );
}