const groups = [
  {
    title: "Languages",
    items: ["Java", "JavaScript", "C++"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    items: ["Spring Boot", "Node.js", "Express.js"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "PostgreSQL"],
  },
  {
    title: "APIs & Tools",
    items: ["REST APIs", "JSON", "Postman", "Git", "Maven"],
  },
  {
    title: "Concepts",
    items: ["OOP", "DSA", "MVC", "SDLC", "Agile"],
  },
];

const Skills = () => (
  <section id="skills" className="py-28 relative">
    <div className="absolute inset-0 -z-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-3xl" />
    </div>
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest">
          Tech Stack
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          Tools I work <span className="text-gradient">with</span>
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g) => (
          <div
            key={g.title}
            className="glass glow-border rounded-3xl p-7 hover:-translate-y-1 transition-transform"
          >
            <h3 className="text-lg font-bold mb-5">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <span
                  key={i}
                  className="rounded-full border border-border bg-muted/40 px-3.5 py-1.5 text-sm text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  {i}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
