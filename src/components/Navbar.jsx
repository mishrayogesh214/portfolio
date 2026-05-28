export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-black/30 border-b border-gray-800">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-5">
        <h1 className="text-2xl font-bold text-white">
          Yogesh
        </h1>

        <div className="flex gap-8 text-gray-300">
          <a href="#about" className="hover:text-white transition">
            About
          </a>

          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}