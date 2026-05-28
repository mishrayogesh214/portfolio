const skills = [
  "Python",
  "Django",
  "Flask",
  "FastAPI",
  "React",
  "Tailwind CSS",
  "JavaScript",
  "OpenAI API",
  "Gemini API",
  "Git",
  "GitHub",
  "Pandas",
  "SQLite",
  "MySQL",
  "Postgress",
  "Automation",
];

export default function Skills() {
  return (
    <section className="py-28 px-6 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-14 text-center">
          Skills
        </h2>

        <div className="flex flex-wrap justify-center gap-5">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 hover:border-blue-500 hover:-translate-y-1 transition px-6 py-4 rounded-2xl text-lg"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}