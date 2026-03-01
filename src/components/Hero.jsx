import bg from '../assets/space-bg.jpg'

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center px-6"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative z-10 text-center max-w-4xl backdrop-blur-xl bg-white/5 border border-white/10 p-10 md:p-16 rounded-3xl shadow-2xl">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 tracking-tight">
          JOEFFREY BARRY
        </h1>
        <p className="text-2xl md:text-3xl text-cyan-400 mb-6">
          Fullstack Developer & Programmer
        </p>

        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Specializing in frontend & backend - HTML, CSS, JavaScript, React, Node.js, PHP,
          Java, Python, C/C++, and more.
        </p>

        <div className="flex justify-center gap-10 text-4xl">
          <a href="https://github.com/TheSwiss-Programmer" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
            <i className="ri-github-fill"></i>
          </a>
          <a href="https://www.instagram.com/barry_joeffrey/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
            <i className="ri-instagram-line"></i>
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition">
            <i className="ri-linkedin-box-fill"></i>
          </a>
        </div>

        <div className="mt-16 animate-bounce">
          <i className="ri-arrow-down-s-line text-5xl text-cyan-500"></i>
          <p className="text-sm mt-2 uppercase tracking-widest">Scroll Down</p>
        </div>
      </div>
    </section>
  )
}

export default Hero