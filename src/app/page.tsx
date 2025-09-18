export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-gray-100">
      {/* Hero Section */}
      <section className="relative text-center py-28 px-6 overflow-hidden">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
          Hi, I’m AI agent <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent"></span>
        </h1>
        <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
          A creative Web Developer focused on crafting unique digital experiences with <span className="text-cyan-400">Next.js</span> and <span className="text-indigo-400">Tailwind CSS</span>.
        </p>
        <div className="mt-10 flex justify-center gap-6">
          <button className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-lg hover:bg-cyan-400 shadow-lg">
            View Work
          </button>
          <button className="px-6 py-3 border border-indigo-500 text-indigo-400 font-semibold rounded-lg hover:bg-indigo-500 hover:text-white shadow-lg">
            Contact
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-8 bg-slate-900/60 backdrop-blur">
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-12">About Me</h2>
        <div className="max-w-4xl mx-auto text-center text-gray-300 leading-relaxed">
          <p>
            I am passionate about building <span className="text-indigo-400">modern, clean, and scalable</span> web applications.  
            With strong skills in both frontend and backend development, I focus on delivering <span className="text-cyan-400">professional results</span> that users enjoy interacting with.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-8">
        <h2 className="text-3xl font-bold text-center text-indigo-300 mb-12">Skills</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Frontend", desc: "React, Next.js, Tailwind, UI/UX" },
            { title: "Backend", desc: "Node.js, Express.js, APIs, Databases" },
            { title: "Tools", desc: "Git, Figma, Postman, Deployment" },
          ].map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900/70 p-8 rounded-xl border border-slate-700 hover:border-cyan-400 transition-all hover:shadow-lg hover:shadow-cyan-500/20"
            >
              <h3 className="text-xl font-semibold text-cyan-400">{skill.title}</h3>
              <p className="mt-4 text-gray-400">{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-8 bg-slate-900/60">
        <h2 className="text-3xl font-bold text-center text-cyan-300 mb-12">Projects</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            { title: "Portfolio Site", desc: "A modern portfolio built with Next.js and Tailwind CSS." },
            { title: "E-commerce App", desc: "Full-stack shopping platform with payment integration." },
            { title: "AI Dashboard", desc: "Analytics dashboard with futuristic design and charts." },
          ].map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl hover:scale-105 transition-transform shadow-md hover:shadow-indigo-500/30"
            >
              <h3 className="text-xl font-semibold text-indigo-400">{project.title}</h3>
              <p className="mt-3 text-gray-400">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-8 text-center">
        <h2 className="text-3xl font-bold text-indigo-300">Contact Me</h2>
        <p className="mt-4 text-gray-400">Let’s work together and build something unique!</p>
        <div className="mt-6">
          <button className="px-8 py-3 bg-indigo-500 text-white font-semibold rounded-lg hover:bg-indigo-400 shadow-lg">
            Get in Touch
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-center py-6 text-gray-500 text-sm border-t border-slate-800">
        © 2025 Your Name | Designed with ❤️ using Next.js & Tailwind CSS
      </footer>
    </main>
  );
}
