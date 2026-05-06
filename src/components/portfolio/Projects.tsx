import { Mic, Languages, Volume2, Zap } from "lucide-react";

const features = [
  { icon: Mic, label: "Speech Recognition" },
  { icon: Languages, label: "Real-time Translation" },
  { icon: Volume2, label: "Text-to-Speech" },
  { icon: Zap, label: "Hands-free UX" },
];

const Projects = () => (
  <section id="projects" className="py-28 relative">
    <div className="container">
      <div className="max-w-2xl mb-16">
        <p className="text-sm font-semibold text-primary uppercase tracking-widest">
          Featured Project
        </p>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold">
          Things I've <span className="text-gradient">built</span>
        </h2>
      </div>

      <article className="glass glow-border rounded-3xl overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-0">
          <div className="relative p-10 lg:p-14 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
              Full Stack · AI
            </div>
            <h3 className="mt-5 text-3xl md:text-4xl font-bold leading-tight">
              Multilingual Voice Assistant
            </h3>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              An interactive multilingual voice assistant enabling natural voice
              communication. Built with a responsive React frontend and Flask
              backend, integrating speech recognition, real-time translation,
              and text-to-speech for seamless multi-language interaction and
              accessibility.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["React.js", "Flask", "Speech Recognition", "TTS", "Translation API"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-muted/40 px-3 py-1 text-xs"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative p-10 lg:p-14 border-t lg:border-t-0 lg:border-l border-border bg-muted/20">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">
              Highlights
            </h4>
            <ul className="space-y-5">
              {features.map((f) => (
                <li key={f.label} className="flex items-center gap-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-primary-foreground shadow-[var(--shadow-glow)]">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <span className="text-base font-medium">{f.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  </section>
);

export default Projects;
