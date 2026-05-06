import { Award, Briefcase } from "lucide-react";

const Experience = () => (
  <section id="experience" className="py-28 relative">
    <div className="container grid lg:grid-cols-2 gap-12">
      <div>
        <p className="text-sm font-semibold text-primary uppercase tracking-widest">
          Experience
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          Internship & <span className="text-gradient">Training</span>
        </h2>

        <div className="mt-10 relative pl-8 border-l-2 border-border">
          <div className="absolute -left-2.5 top-0 h-5 w-5 rounded-full bg-gradient-to-br from-primary to-secondary shadow-[var(--shadow-glow)]" />
          <div className="glass rounded-2xl p-7">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                <Briefcase className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold">EDGE — Full Stack Java Program</h3>
                <p className="text-sm text-primary mt-1">
                  Fortune Cloud Technologies · Bangalore
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Dec 2025 – Present
                </p>
                <ul className="mt-5 space-y-3 text-sm text-muted-foreground leading-relaxed">
                  <li className="flex gap-3">
                    <span className="text-primary">▹</span>
                    Advancing expertise in Core & Advanced Java with OOP, JDBC,
                    and backend architecture design.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">▹</span>
                    Building scalable Spring Boot REST APIs integrated with
                    MySQL databases and responsive frontends.
                  </li>
                  <li className="flex gap-3">
                    <span className="text-primary">▹</span>
                    Working on real-time full-stack projects using Git and
                    Maven, improving collaborative dev practices.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="text-sm font-semibold text-primary uppercase tracking-widest">
          Certifications
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          Continuous <span className="text-gradient">learning</span>
        </h2>
        <div className="mt-10 space-y-4">
          {[
            { t: "Application Developer Web Mobile", o: "Rooman Technologies Pvt Ltd" },
            { t: "Full Stack Java Developer", o: "Government Tool Room & Training Centre" },
            { t: "Life Skills (Jeevan Kaushal) 2.0", o: "Wadhwani Foundation" },
            { t: "The Web Development Bootcamp 2025", o: "Udemy" },
          ].map((c) => (
            <div
              key={c.t}
              className="glass glow-border rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 transition-transform"
            >
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-semibold">{c.t}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{c.o}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
