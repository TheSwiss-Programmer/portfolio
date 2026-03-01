function About() {
  return (
    <section id="about" className="py-24 px-6 bg-gradient-to-b from-black to-cyan-950">
      <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">About Me</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="text-gray-300 leading-relaxed text-lg">
          <p className="mb-6">
            I'm currently a 3rd-year BS Information Technology student at Saint Louis University, Baguio City, Philippines.
          </p>
          <p className="mb-6">
            Passionate about full-stack web development, DevOps, cloud systems, and pushing what's possible on the web.
            Constantly learning and exploring emerging technologies.
          </p>
          <p>
            Email: <a href="mailto:barryjoeffrey@gmail.com" className="text-cyan-400 hover:underline">barryjoeffrey@gmail.com</a><br />
            Location: Baguio City, Philippines
          </p>
        </div>

        <div className="flex flex-wrap gap-6 justify-center md:justify-end">
          {['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'PHP', 'Java', 'Python', 'C++', 'PostgreSQL', 'MySQL', 'MongoDB', 'AWS', 'Docker'].map((skill) => (
            <div key={skill} className="bg-cyan-950/50 border border-cyan-800/50 px-5 py-3 rounded-full text-sm font-medium">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About