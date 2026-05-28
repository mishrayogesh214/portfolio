const projects = [
  {
    title: "Price Tracker",
    desc: "Tracks product prices automatically and sends alerts.",
  },
  {
    title: "Resume Parser",
    desc: "AI-powered resume analysis system.",
  },
  {
    title: "Telegram Bot",
    desc: "Automation bot built with Python and Telegram API.",
  },
  {
    title: "Expense Tracker",
    desc: "Track daily expenses with FastAPI backend.",
  },
  {
    title: "AI PDF Chatbot",
    desc: "Chat with uploaded PDFs using AI models.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-28 px-6 bg-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-16 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-950 border border-slate-800 hover:border-blue-500 rounded-3xl p-8 transition hover:-translate-y-2"
            >
              <h3 className="text-3xl font-bold mb-5">
                {project.title}
              </h3>

              <p className="text-gray-400 text-lg mb-8">
                {project.desc}
              </p>

              <a
                href="https://github.com/mishrayogesh214"
                target="_blank"
                className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-xl inline-block"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}