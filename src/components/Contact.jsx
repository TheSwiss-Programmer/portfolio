function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-cyan-950">
      <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">Contact Us</h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-3xl font-semibold mb-6">Get in Touch</h3>
          <p className="text-gray-300 mb-8 text-lg">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="space-y-4 text-gray-300">
            <p><strong>Email:</strong> barryjoeffrey@gmail.com</p>
            <p><strong>Location:</strong> Baguio City, Philippines</p>
          </div>
        </div>

        <form className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Name"
            className="p-4 rounded-lg bg-white/10 border border-cyan-800 focus:outline-none focus:border-cyan-400 transition"
          />
          <textarea
            placeholder="Message"
            rows={6}
            className="p-4 rounded-lg bg-white/10 border border-cyan-800 focus:outline-none focus:border-cyan-400 transition"
          ></textarea>
          <button className="bg-cyan-600 hover:bg-cyan-500 py-4 rounded-lg font-medium transition">
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact