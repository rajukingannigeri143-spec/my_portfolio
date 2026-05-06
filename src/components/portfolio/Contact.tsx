import { Mail, MapPin, Phone, Github } from "lucide-react";

const Contact = () => (
  <section id="contact" className="py-28 relative">
    <div className="container">
      <div className="glass rounded-[2rem] p-10 md:p-16 text-center relative overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[600px] rounded-full bg-primary/30 blur-3xl" />
        <div className="relative">
          <p className="text-sm font-semibold text-primary uppercase tracking-widest">
            Get In Touch
          </p>
          <h2 className="mt-3 text-4xl md:text-6xl font-bold">
            Let's build something <span className="text-gradient">amazing</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-lg max-w-xl mx-auto">
            I'm currently open to new opportunities and collaborations. Drop a
            message and I'll get back to you soon.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:rajukingannigeri143@gmail.com"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-4 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-105 transition-transform"
            >
              <Mail className="h-4 w-4" /> Email Me
            </a>
            <a
              href="tel:+919448432814"
              className="inline-flex items-center gap-3 rounded-full glass px-8 py-4 text-sm font-semibold hover:border-primary transition-colors"
            >
              <Phone className="h-4 w-4" /> +91 9448432814
            </a>
          </div>

          <div className="mt-12 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto text-left">
            {[
              { icon: Mail, l: "Email", v: "rajukingannigeri143@gmail.com" },
              { icon: Phone, l: "Phone", v: "+91 9448432814" },
              { icon: MapPin, l: "Location", v: "Bangalore, Karnataka" },
            ].map((i) => (
              <div key={i.l} className="rounded-2xl border border-border p-5 bg-muted/20">
                <i.icon className="h-5 w-5 text-primary" />
                <p className="text-xs text-muted-foreground mt-3 uppercase tracking-wider">
                  {i.l}
                </p>
                <p className="text-sm font-medium mt-1 break-words">{i.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="mt-16 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Raju Annigeri. Crafted with React &
        Tailwind.
      </footer>
    </div>
  </section>
);

export default Contact;
