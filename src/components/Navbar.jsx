function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-lg border-b border-cyan-900/30 px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold">
        Dev<span className="text-cyan-400">Portfolio</span>
      </h1>

      <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-wider">
        <a href="#home" className="hover:text-cyan-400 transition">Home</a>
        <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
        <a href="#about" className="hover:text-cyan-400 transition">About</a>
      </div>

      <a
        href="#contact"
        className="bg-cyan-600 hover:bg-cyan-500 px-5 py-2 rounded-full text-sm font-medium transition"
      >
        Contact
      </a>
    </nav>
  )
}

export default Navbar