import { Code2, GraduationCap, Rocket } from "lucide-react";

const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    body: "Bachelor of Engineering, Alvas Institute of Engineering and Technology (2021–2025), Moodbidri, India.",
  },
  {
    icon: Code2,
    title: "Specialization",
    body: "Certified Full Stack Java Developer with hands-on Spring Boot, React, and MySQL experience.",
  },
  {
    icon: Rocket,
    title: "Mission",
    body: "Deliver high-quality, scalable, user-friendly software in collaborative engineering teams.",
  },
];

const About = () => (
  <section id="about" className="py-28 relative">
    <div className="container">
      <div className="max-w-2xl mb-16">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest">
          About Me
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          Building software that <span className="text-gradient">matters</span>
        </h2>
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
          A highly motivated Full Stack Java Developer proficient in building
          dynamic web solutions. I love turning complex problems into elegant,
          performant interfaces backed by clean, well-architected APIs.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div
            key={c.title}
            className="glass glow-border rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-500"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-[var(--shadow-glow)]">
              <c.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 text-xl font-bold">{c.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{c.body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
