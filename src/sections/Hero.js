import React, { useEffect, useState } from "react";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import DeveloperCharacter from "../components/DeveloperCharacter";
import { personal, social } from "../data";

const roles = [
  "Full-Stack Developer",
  "React.js Enthusiast",
  "AIML Engineer",
  "UI/UX Craftsman",
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;
    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => setDisplayed(currentRole.slice(0, displayed.length + 1)), 65);
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 38);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden mesh-gradient noise-bg">
      {/* Grid bg */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage: `linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
      {/* Orbs */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-float" />
      <div className="absolute -bottom-16 -left-32 w-80 h-80 rounded-full bg-secondary/10 blur-3xl animate-float animation-delay-400" />
      <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6 md:px-12 lg:px-24 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ——— Left: Text ——— */}
          <div className="order-2 lg:order-1">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 border-accent/20 text-sm font-mono text-accent animate-fade-up">
              <span className="glow-dot" />
              Open to internships &amp; opportunities
            </div>

            {/* Name */}
            <h1
              className="font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-none mb-3 animate-fade-up"
              style={{ animationDelay: "100ms", opacity: 0 }}
            >
              Hi, I'm <br />
              <span className="gradient-text">{personal.name}</span>
            </h1>

            {/* Typing role */}
            <div
              className="font-display text-xl md:text-2xl font-semibold text-slate-500 dark:text-slate-400 mb-5 h-8 animate-fade-up"
              style={{ animationDelay: "200ms", opacity: 0 }}
            >
              {displayed}
              <span className="animate-pulse text-accent ml-0.5">|</span>
            </div>

            {/* Tagline */}
            <p
              className="text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg mb-4 animate-fade-up"
              style={{ animationDelay: "280ms", opacity: 0 }}
            >
              {personal.tagline}
            </p>

            {/* College tag */}
            <div
              className="inline-flex items-center gap-2 mb-8 animate-fade-up"
              style={{ animationDelay: "340ms", opacity: 0 }}
            >
              <span className="tag">🎓 {personal.college} · AIML · CGPA {personal.cgpa}</span>
            </div>

            {/* CTAs */}
            <div
              className="flex flex-wrap gap-3 mb-10 animate-fade-up"
              style={{ animationDelay: "420ms", opacity: 0 }}
            >
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
                className="btn-primary"
              >
                <Sparkles size={15} />
                View Projects
              </a>
              <a href={personal.resumeUrl} className="btn-secondary" download>
                <Download size={15} />
                Download Resume
              </a>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 animate-fade-up" style={{ animationDelay: "500ms", opacity: 0 }}>
              {[
                { icon: <GithubIcon size={17} />, href: social.github, label: "GitHub" },
                { icon: <LinkedinIcon size={17} />, href: social.linkedin, label: "LinkedIn" },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 glass-card hover:border-accent/30 hover:text-accent hover:scale-110 transition-all duration-200"
                >
                  {icon}
                </a>
              ))}
              <div className="h-4 w-px bg-slate-200 dark:bg-white/10 mx-1" />
              <span className="text-sm text-slate-400 font-mono">📍 {personal.location}</span>
            </div>
          </div>

          {/* ——— Right: Animated Character ——— */}
          <div
            className="order-1 lg:order-2 flex justify-center lg:justify-end animate-fade-up"
            style={{ animationDelay: "150ms", opacity: 0 }}
          >
            <div className="animate-float">
              <DeveloperCharacter />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-14 animate-bounce">
          <button
            onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            className="p-2 text-slate-400 hover:text-accent transition-colors"
            aria-label="Scroll down"
          >
            <ArrowDown size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
