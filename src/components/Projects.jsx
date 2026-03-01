import websiteImg from '../assets/website.jpg';  
import cpuSched from '../assets/cpuscheduling.jpg';   
import hangman from '../assets/hangman.jpg';  

function Projects() {
    
  const projects = [
    {
      title: "Hangman Game",
      desc: "Multiplayer Hangman in Python & Java (old-school tech integration)",
      role: "Project Manager & Lead Programmer (Python)",
      link: "https://github.com/TheSwiss-Programmer",
      image: hangman,
    },
    {
      title: "SLU-PrintBT",
      desc: "Printing booking system website (Project Manager, Admin, Backend)",
      role: "Website Administrator (PHP) + Backend Developer",
      link: "https://slu-printbt.infinityfreeapp.com",
      image: websiteImg,
    },
    {
      title: "CPU Scheduling Simulator",
      desc: "Simulates CPU scheduling algorithms across different processors",
      role: "Lead Java Programmer",
      link: "https://github.com/TheSwiss-Programmer",
      image: cpuSched,
    },
  ]

  return (
    <section id="projects" className="py-24 px-6 bg-black/90">
      <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">Featured Projects</h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {projects.map((proj, i) => (
          <div
            key={i}
            className="group bg-gradient-to-b from-gray-900 to-black border border-cyan-900/50 rounded-2xl overflow-hidden hover:scale-105 transition duration-300 shadow-xl"
          >
            <img src={proj.image} alt={proj.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3">{proj.title}</h3>
              <p className="text-gray-400 mb-4">{proj.desc}</p>
              <p className="text-sm text-cyan-300 mb-6">{proj.role}</p>
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-cyan-600 hover:bg-cyan-500 px-6 py-3 rounded-full text-sm font-medium transition"
              >
                View on GitHub / Live
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects