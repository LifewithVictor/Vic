export default function Contact() {
    return (
      <div className="px-6 md:px-12 py-20 max-w-4xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-8">
          <span className="text-gray-400">04.</span> Get in Touch
        </h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
          I'm currently available for freelance web projects. If you have an idea or just want to say hi, feel free to reach out.
        </p>
        <a
          href="mailto:kiambivictormuriithi@gmail.com"
          className="text-2xl md:text-3xl text-gray-300 hover:text-white underline"
        >
          you@email.com
        </a>
        <div className="mt-12 flex justify-center space-x-6 text-gray-500">
          {['G', 'L', 'X', '@'].map((icon, i) => (
            <span key={i} className="text-xl font-mono hover:text-gray-200 cursor-pointer">{icon}</span>
          ))}
        </div>
      </div>
    );
  }