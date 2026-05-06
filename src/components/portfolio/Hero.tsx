import heroBg from "@/assets/hero-bg.jpg";
import avatar from "@/assets/avatar.jpg";
import { ArrowDown, Github, Mail, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28"
    >
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-glow-pulse" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/30 blur-3xl animate-glow-pulse" />

      <div className="container relative grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Available for opportunities
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Hi, I'm <span className="text-gradient">Raju</span>
            <br />
            Annigeri
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-medium text-muted-foreground">
            Full Stack Java Developer
          </p>
          <p className="mt-6 max-w-xl text-base text-muted-foreground leading-relaxed">
            Crafting dynamic, scalable web solutions with Java, Spring Boot,
            React, and MySQL. Passionate about building user-friendly products
            in collaborative engineering teams.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
            >
              View My Work <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="mailto:rajukingannigeri143@gmail.com"
              className="inline-flex items-center gap-2 rounded-full glass px-7 py-3 text-sm font-semibold hover:border-primary transition-colors"
            >
              <Mail className="h-4 w-4" /> Get In Touch
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div>
              <div className="text-2xl font-bold text-foreground">2025</div>
              <div>BE Graduate</div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <div className="text-2xl font-bold text-foreground">10+</div>
              <div>Technologies</div>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <div className="text-2xl font-bold text-foreground">4</div>
              <div>Certifications</div>
            </div>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end animate-fade-up">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary blur-2xl opacity-60 animate-glow-pulse" />
            <div className="relative h-72 w-72 md:h-96 md:w-96 rounded-full overflow-hidden border-2 border-primary/40 shadow-[var(--shadow-glow-violet)] animate-float bg-gradient-to-br from-primary/10 to-secondary/10">
              <img
                src={avatar}
                alt="Raju Annigeri portrait"
                width={768}
                height={768}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 shadow-[var(--shadow-card)] animate-float">
              <div className="text-xs text-muted-foreground">Currently</div>
              <div className="text-sm font-semibold">@ Fortune Cloud</div>
            </div>
            <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 shadow-[var(--shadow-card)] animate-float" style={{ animationDelay: "1s" }}>
              <div className="text-xs text-muted-foreground">Location</div>
              <div className="text-sm font-semibold">Bangalore, IN</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
