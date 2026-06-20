import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";
import { HeroScene } from "@/components/HeroScene";
import { SpiderCursor } from "@/components/SpiderCursor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rajesh A — DevOps Engineer | Spider-Verse Portfolio" },
      { name: "description", content: "AWS Certified DevOps Engineer slinging CI/CD pipelines and swinging through cloud infra. Docker · Kubernetes · Jenkins · AWS." },
    ],
  }),
  component: Portfolio,
});

const skills = [
  { name: "AWS", level: 90, color: "bg-spider-red" },
  { name: "Docker", level: 88, color: "bg-spider-blue" },
  { name: "Kubernetes", level: 82, color: "bg-spider-yellow" },
  { name: "Jenkins", level: 85, color: "bg-spider-red" },
  { name: "Linux", level: 88, color: "bg-spider-yellow" },
  { name: "Python", level: 80, color: "bg-spider-blue" },
  { name: "Shell Scripting", level: 85, color: "bg-spider-red" },
  { name: "Git / GitHub", level: 90, color: "bg-spider-blue" },
];

const projects = [
  {
    n: "01", panel: "panel",
    title: "End-to-End CI/CD Pipeline",
    stack: ["Jenkins", "Docker", "AWS ECR", "Kubernetes"],
    desc: "Automated CI/CD that builds Docker images, pushes to AWS ECR, and deploys to Kubernetes. Verified releases with kubectl & pipeline logs.",
    villain: "GREEN GOBLIN of Manual Deploys",
  },
  {
    n: "02", panel: "panel-blue",
    title: "Twellr AI — Hair & Skin Analysis",
    stack: ["Docker", "AWS", "Jenkins", "Nginx", "Linux"],
    desc: "Deployed and maintained Twellr AI across dev & UAE environments. Managed Dockerized services, supported Jenkins CI/CD, log analysis & troubleshooting.",
    villain: "DOC OCK of Outages",
  },
  {
    n: "03", panel: "panel-yellow",
    title: "BIOART — Dev Environment",
    stack: ["Docker", "Kubernetes", "AWS ECR", "Jenkins"],
    desc: "Built Docker images for multiple backend services and deployed them to Kubernetes. Supported CI/CD workflows and verified releases via kubectl.",
    villain: "SANDMAN of Config Drift",
  },
];

const experience = [
  { role: "DevOps Engineer", company: "Iagami Technologies", period: "MAY 2026 — NOW",
    bullets: ["Deployed & maintained Twellr AI across dev and UAE environments.", "Managed Dockerized API Gateway, Django backend & frontend services.", "Supported CI/CD workflows & releases using Jenkins."] },
  { role: "DevOps & Python Intern", company: "Iagami Technologies", period: "OCT 2025 — APR 2026",
    bullets: ["Containerized services with Docker and supported releases.", "Built automation with Python and Shell scripting."] },
  { role: "DevOps Intern", company: "TechAffinity Consulting", period: "JUN 2025 — SEP 2025",
    bullets: ["Assisted with Docker-based application containerization.", "Supported Kubernetes (Minikube) deployments.", "Automated tasks using Python & Shell scripting."] },
];

const marqueeWords = ["THWIP", "AWS", "DOCKER", "JENKINS", "K8s", "CI/CD", "BAMF!", "DEPLOY", "POW!", "NGINX", "LINUX", "GIT", "ZOOM!"];

function Portfolio() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);

  // global tilt for hero parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 30);
      my.set((e.clientY / window.innerHeight - 0.5) * 30);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <SpiderCursor />

      {/* NAV */}
      <motion.nav
        initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50"
      >
        <div className="backdrop-blur-md bg-background/70 border-b-2 border-foreground">
          <div className="mx-auto max-w-7xl px-6 py-3 flex items-center justify-between">
            <a href="#home" className="flex items-center gap-2 glitch">
              <SpiderLogo />
              <span className="font-display text-2xl tracking-wider chroma-yellow">RAJ-VERSE</span>
            </a>
            <div className="hidden md:flex gap-8 text-xs uppercase tracking-[0.3em] font-bold">
              {["Origin", "Powers", "Missions", "Chronicles", "Signal"].map((l, i) => (
                <a key={l} href={["#about", "#skills", "#projects", "#experience", "#contact"][i]} className="story-link text-foreground/80 hover:text-primary transition-colors">
                  {l}
                </a>
              ))}
            </div>
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-display tracking-widest text-sm border-2 border-foreground shadow-[3px_3px_0_0_oklch(0.98_0.02_80)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
              THWIP ME
            </a>
          </div>
        </div>
      </motion.nav>

      {/* MARQUEE TICKER */}
      <div className="fixed top-[60px] left-0 right-0 z-40 bg-accent text-accent-foreground border-b-2 border-foreground overflow-hidden h-8">
        <div className="marquee-track whitespace-nowrap flex font-display tracking-widest text-lg">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="mx-4 inline-flex items-center gap-4">
              {w} <span className="text-primary">★</span>
            </span>
          ))}
        </div>
      </div>

      {/* HERO */}
      <section ref={heroRef} id="home" className="relative min-h-screen flex items-center justify-center pt-24 scanlines overflow-hidden">
        {/* halftone backdrops */}
        <div className="absolute inset-0 halftone-fade opacity-60" />
        <div className="absolute top-20 -left-20 w-[400px] h-[400px] rounded-full halftone-blue opacity-30 blur-[1px]" />
        <div className="absolute bottom-10 -right-20 w-[500px] h-[500px] rounded-full halftone-yellow opacity-25 blur-[1px]" />

        {/* 3D scene */}
        <motion.div style={{ x: sx, y: sy }} className="absolute inset-0 opacity-90">
          <HeroScene />
        </motion.div>

        {/* radial vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.1_0.03_280)_85%)]" />

        {/* Comic action burst, top left */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: -12 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
          className="absolute top-28 left-6 md:left-12 w-28 h-28 md:w-36 md:h-36 bg-accent burst flex items-center justify-center text-accent-foreground font-display text-2xl md:text-3xl drift z-10"
        >
          THWIP!
        </motion.div>

        {/* Speech bubble bottom right */}
        <motion.div
          initial={{ opacity: 0, x: 60, y: 30 }} animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 1.2 }}
          className="hidden md:block absolute bottom-32 right-10 max-w-[240px] bubble font-bold text-sm z-10"
        >
          "With great DevOps comes great <span className="text-primary">UPTIME.</span>"
        </motion.div>

        {/* HERO TEXT */}
        <motion.div style={{ y: heroY, opacity: heroOpacity, scale: titleScale }} className="relative z-20 text-center px-6 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-6 px-4 py-1 border-2 border-foreground bg-spider-blue text-foreground font-mono text-xs uppercase tracking-[0.4em]"
          >
            <span className="w-2 h-2 rounded-full bg-primary pulse-red" />
            EARTH-616 · TRICHY DIMENSION
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}
            className="font-display text-[clamp(3.5rem,11vw,9rem)] leading-[0.85] chroma"
          >
            RAJESH<br/>
            <span className="text-accent">ANNADURAI</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            className="mt-6 font-zine text-xl md:text-3xl tracking-[0.2em] uppercase text-foreground/80"
          >
            <span className="text-primary">»</span> Your Friendly Neighborhood <span className="gradient-spider">DevOps Engineer</span> <span className="text-primary">«</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <a href="#projects" className="px-7 py-3 bg-primary text-primary-foreground font-display tracking-widest text-lg border-2 border-foreground shadow-[5px_5px_0_0_oklch(0.98_0.02_80)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all">
              SEE THE HEROICS →
            </a>
            <a href="#contact" className="px-7 py-3 bg-foreground text-background font-display tracking-widest text-lg border-2 border-foreground shadow-[5px_5px_0_0_oklch(0.62_0.26_27)] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all">
              SEND A SIGNAL
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
            className="mt-12 flex items-center justify-center gap-6 md:gap-12 font-mono text-xs uppercase tracking-widest text-foreground/60"
          >
            <Stat label="Projects" value="3+" />
            <Stat label="AWS Cert" value="CLP" />
            <Stat label="HackerRank" value="100+" />
            <Stat label="Long Run" value="18km" />
          </motion.div>
        </motion.div>

        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-[0.5em] text-foreground/50 z-20">
          ↓ SWING DOWN
        </motion.div>
      </section>

      {/* COMIC PANELS — ABOUT */}
      <section id="about" className="relative py-32 px-6 scanlines">
        <div className="absolute inset-0 halftone opacity-[0.04]" />
        <div className="mx-auto max-w-6xl relative">
          <SectionHeader chip="ISSUE #01" title="ORIGIN STORY" />

          <div className="mt-16 grid md:grid-cols-12 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="panel p-8 md:col-span-7 relative"
            >
              <div className="absolute -top-4 -left-4 px-3 py-1 bg-accent text-accent-foreground font-display tracking-widest text-sm border-2 border-foreground">PANEL 1</div>
              <p className="font-zine text-2xl md:text-3xl leading-tight uppercase">
                In the bustling streets of <span className="text-primary">Trichy</span>, a quiet engineer answers the call when production goes <span className="text-primary">DOWN</span>...
              </p>
              <p className="mt-6 text-foreground/80 leading-relaxed">
                I'm a DevOps Engineer with hands-on experience in CI/CD automation, cloud operations, and containerized deployments. AWS Certified Cloud Practitioner, fluent in Linux, Docker, Jenkins, Kubernetes & Nginx — I keep production villains in check across dev and UAE environments.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}
              className="panel panel-blue p-6 md:col-span-5 flex flex-col gap-3"
            >
              <div className="absolute -top-4 -left-4 px-3 py-1 bg-secondary text-secondary-foreground font-display tracking-widest text-sm border-2 border-foreground">DOSSIER</div>
              <Dossier label="ALIAS" value="Rajesh A." />
              <Dossier label="BASE" value="Trichy, TN" />
              <Dossier label="CLASS" value="DevOps Engineer" />
              <Dossier label="EDU" value="B.E. CSE · 7.8 CGPA" />
              <Dossier label="CERT" value="AWS Cloud Practitioner" />
              <Dossier label="POWERS" value="CI/CD · Cloud · Containers" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }}
              className="panel panel-yellow p-6 md:col-span-5 bg-accent text-accent-foreground"
            >
              <div className="absolute -top-4 -left-4 px-3 py-1 bg-foreground text-background font-display tracking-widest text-sm border-2 border-foreground">OFF-DUTY</div>
              <p className="font-zine text-xl uppercase">
                When the masks come off — a 5K runner (personal best 18km), gamer, music lover. Handball runner-up at zonal level back in '21.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.35 }}
              className="panel p-8 md:col-span-7 flex flex-col justify-between"
            >
              <div className="absolute -top-4 -left-4 px-3 py-1 bg-primary text-primary-foreground font-display tracking-widest text-sm border-2 border-foreground">MOTTO</div>
              <p className="font-display text-3xl md:text-4xl leading-tight chroma">
                "DEPLOY FAST.<br/>MONITOR HARDER.<br/>SLEEP NEVER."
              </p>
              <div className="mt-6 text-xs font-mono uppercase tracking-widest text-foreground/60">— Spider-Sense Engaged</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS — POWER METER */}
      <section id="skills" className="relative py-32 px-6 bg-secondary/10 scanlines">
        <div className="absolute inset-0 halftone-blue opacity-[0.06]" />
        <div className="mx-auto max-w-6xl relative">
          <SectionHeader chip="ISSUE #02" title="SPIDER POWERS" />

          <div className="mt-16 grid md:grid-cols-2 gap-x-12 gap-y-8">
            {skills.map((s, i) => (
              <motion.div key={s.name}
                initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              >
                <div className="flex justify-between items-end mb-2">
                  <span className="font-display text-2xl tracking-wider">{s.name}</span>
                  <span className="font-mono text-xs text-foreground/60">PWR {s.level}</span>
                </div>
                <div className="relative h-4 bg-card border-2 border-foreground overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                    transition={{ duration: 1.1, delay: i * 0.05, ease: "easeOut" }}
                    className={`h-full ${s.color} relative`}
                  >
                    <div className="absolute inset-0 halftone opacity-30" />
                  </motion.div>
                  {/* tick marks */}
                  {[25, 50, 75].map((t) => (
                    <div key={t} className="absolute top-0 bottom-0 w-px bg-foreground/30" style={{ left: `${t}%` }} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tool sticker grid */}
          <div className="mt-20 flex flex-wrap gap-3 justify-center">
            {["AWS EC2", "S3", "IAM", "VPC", "CloudWatch", "Docker", "Kubernetes", "Jenkins", "Nginx", "Linux", "Python", "Shell", "Git", "GitHub", "Grafana"].map((t, i) => (
              <motion.span key={t}
                initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: (i % 5 - 2) * 2 }}
                viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.1, rotate: 0 }}
                className="px-4 py-2 bg-card border-2 border-foreground font-mono text-sm uppercase tracking-wider shadow-[3px_3px_0_0_oklch(0.62_0.26_27)]"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS — COMIC PANELS */}
      <section id="projects" className="relative py-32 px-6 scanlines">
        <div className="mx-auto max-w-7xl relative">
          <SectionHeader chip="ISSUE #03" title="MISSIONS LOGGED" />

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <motion.article key={p.title}
                initial={{ opacity: 0, y: 80, rotate: i % 2 === 0 ? -3 : 3 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.7 }}
                whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
                className={`${p.panel} p-6 relative overflow-hidden`}
              >
                <div className="absolute inset-0 halftone opacity-[0.04]" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-display text-5xl chroma">#{p.n}</div>
                    <div className="px-3 py-1 bg-primary text-primary-foreground font-mono text-[10px] uppercase tracking-widest border-2 border-foreground">CASE CLOSED</div>
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl leading-tight mb-3">{p.title}</h3>
                  <p className="text-sm text-foreground/80 mb-5 leading-relaxed">{p.desc}</p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {p.stack.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-mono uppercase border border-foreground/50 bg-background/40">{t}</span>
                    ))}
                  </div>
                  <div className="pt-4 border-t-2 border-dashed border-foreground/30 font-display tracking-wider text-sm">
                    <span className="text-primary">VILLAIN:</span> {p.villain} <span className="text-spider-yellow">— DEFEATED.</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE — TIMELINE COMIC STRIP */}
      <section id="experience" className="relative py-32 px-6 bg-card/40 scanlines">
        <div className="absolute inset-0 halftone-yellow opacity-[0.05]" />
        <div className="mx-auto max-w-5xl relative">
          <SectionHeader chip="ISSUE #04" title="THE CHRONICLES" />

          <div className="mt-16 relative pl-10 md:pl-16 border-l-4 border-primary">
            {experience.map((e, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15 }}
                className="relative mb-12 last:mb-0"
              >
                <div className="absolute -left-[52px] md:-left-[78px] top-0 w-10 h-10 rounded-full bg-primary border-4 border-foreground flex items-center justify-center pulse-red">
                  <SpiderEmblem className="w-5 h-5 text-foreground" />
                </div>
                <div className="panel panel-blue p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div>
                      <div className="font-display text-2xl md:text-3xl">{e.role}</div>
                      <div className="text-secondary font-bold tracking-wider">@ {e.company}</div>
                    </div>
                    <div className="font-mono text-xs uppercase tracking-widest px-2 py-1 bg-accent text-accent-foreground border-2 border-foreground">{e.period}</div>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-foreground/80">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2"><span className="text-primary font-bold">▸</span>{b}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-32 px-6 scanlines overflow-hidden">
        <div className="absolute inset-0 halftone opacity-[0.05]" />
        <motion.div
          initial={{ scale: 0, rotate: -20 }} whileInView={{ scale: 1, rotate: -8 }} viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80 }}
          className="absolute top-10 right-6 md:right-20 w-40 h-40 md:w-52 md:h-52 bg-primary burst flex items-center justify-center text-primary-foreground font-display text-3xl md:text-4xl text-center leading-none drift"
        >
          POW!<br/><span className="text-lg">SAY HI</span>
        </motion.div>

        <div className="mx-auto max-w-4xl text-center relative">
          <SectionHeader chip="ISSUE #05" title="SIGNAL THE SPIDER" />

          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="mt-8 font-zine text-2xl md:text-3xl uppercase tracking-wider text-foreground/80"
          >
            Got a pipeline to automate, a cluster to tame, or just want to talk Docker over coffee?
          </motion.p>

          <div className="mt-12 grid sm:grid-cols-2 gap-5">
            {[
              { label: "EMAIL", val: "rajannadurai22@gmail.com", href: "mailto:rajannadurai22@gmail.com", panel: "panel" },
              { label: "PHONE", val: "+91 84380 52599", href: "tel:+918438052599", panel: "panel panel-blue" },
              { label: "LINKEDIN", val: "rajesh-annadurai", href: "https://www.linkedin.com/in/rajesh-annadurai-0b2941251/", panel: "panel panel-yellow" },
              { label: "WEB", val: "rajz-portfolio.vercel.app", href: "https://rajz-portfolio.vercel.app/", panel: "panel" },
            ].map((c, i) => (
              <motion.a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className={`${c.panel} p-6 text-left block`}
              >
                <div className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-2">» {c.label}</div>
                <div className="font-display text-xl md:text-2xl break-all">{c.val}</div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <footer className="relative py-10 px-6 border-t-2 border-foreground bg-background text-center">
        <div className="flex flex-col items-center gap-3">
          <SpiderLogo />
          <p className="font-mono text-xs uppercase tracking-widest text-foreground/60">
            © {new Date().getFullYear()} RAJESH ANNADURAI · WITH GREAT DEPLOYS COMES GREAT UPTIME.
          </p>
        </div>
      </footer>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="font-display text-3xl text-accent">{value}</div>
      <div>{label}</div>
    </div>
  );
}

function Dossier({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-1.5 border-b border-dashed border-foreground/20">
      <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/60">{label}</span>
      <span className="font-display tracking-wider">{value}</span>
    </div>
  );
}

function SectionHeader({ chip, title }: { chip: string; title: string }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <motion.div
        initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
        className="px-3 py-1 bg-accent text-accent-foreground font-mono text-xs uppercase tracking-[0.4em] border-2 border-foreground"
      >
        {chip}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="font-display text-5xl md:text-7xl chroma leading-none"
      >
        {title}
      </motion.h2>
    </div>
  );
}

function SpiderLogo() {
  return (
    <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
      <ellipse cx="16" cy="14" rx="5" ry="6" fill="oklch(0.62 0.26 27)" />
      <ellipse cx="16" cy="20" rx="4" ry="5" fill="oklch(0.62 0.26 27)" />
      <path d="M11 14 L4 8 M11 16 L3 18 M11 18 L4 24 M21 14 L28 8 M21 16 L29 18 M21 18 L28 24 M14 9 L12 3 M18 9 L20 3" stroke="oklch(0.62 0.26 27)" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function SpiderEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <ellipse cx="12" cy="10" rx="3" ry="4" />
      <ellipse cx="12" cy="15" rx="2.5" ry="3" />
    </svg>
  );
}
