import React from "react";
import { Terminal, Heart, ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personal, social } from "../data";

const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200 dark:border-white/5 bg-white/50 dark:bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-24 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-2 group">
            <span className="p-1.5 rounded-lg bg-accent/10 border border-accent/20">
              <Terminal size={14} className="text-accent" />
            </span>
            <span className="font-display font-bold text-base tracking-tight">
              Akshith<span className="text-accent">.dev</span>
            </span>
          </a>
          <p className="text-xs text-slate-400 flex items-center gap-1.5">
            © {year} {personal.name} · Built with <Heart size={11} className="text-red-400 fill-current" /> React & Tailwind
          </p>
          <div className="flex items-center gap-2">
            {[
              { icon: <GithubIcon size={15} />, href: social.github, label: "GitHub" },
              { icon: <LinkedinIcon size={15} />, href: social.linkedin, label: "LinkedIn" },
            ].map(({ icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="p-2 rounded-lg text-slate-400 hover:text-accent hover:bg-accent/10 transition-all duration-200">
                {icon}
              </a>
            ))}
            <div className="w-px h-4 bg-slate-200 dark:bg-white/10 mx-1" />
            <button onClick={scrollTop} aria-label="Back to top"
              className="p-2 rounded-lg text-slate-400 hover:text-accent hover:bg-accent/10 transition-all duration-200 hover:-translate-y-0.5">
              <ArrowUp size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
