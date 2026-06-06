import React, { useState } from "react";
import { ExternalLink, Star, ArrowRight } from "lucide-react";
import { GithubIcon } from "../components/SocialIcons";
import AnimatedSection from "../components/AnimatedSection";
import { projects } from "../data";

const ProjectCard = ({ project, delay, featured }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <AnimatedSection delay={delay}>
      <div
        className="project-card h-full flex flex-col relative overflow-hidden group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          className="h-1 w-full transition-all duration-500"
          style={{
            background: `linear-gradient(90deg, ${project.color}60, ${project.color})`,
            transform: hovered ? "scaleX(1)" : "scaleX(0.4)",
            transformOrigin: "left",
          }}
        />
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.color}08, transparent 60%)` }}
        />
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}
            >
              {project.emoji}
            </div>
            {featured && (
              <div className="flex items-center gap-1 text-xs font-mono text-amber-400">
                <Star size={11} fill="currentColor" /> Featured
              </div>
            )}
          </div>
          <h3 className="font-display font-bold text-lg mb-2 group-hover:text-accent transition-colors duration-200">
            {project.title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1 mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-2.5 py-1 rounded-full font-mono bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-white/5">
                {tag}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-auto">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg glass-card hover:border-accent/30 hover:text-accent transition-all duration-200">
              <GithubIcon size={13} /> Code
            </a>
            {project.demo && project.demo !== "#" && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg bg-accent/10 border border-accent/20 text-accent hover:bg-accent hover:text-slate-950 transition-all duration-200">
                <ExternalLink size={13} /> Live Demo
              </a>
            )}
            <div className={`ml-auto transition-all duration-300 ${hovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>
              <ArrowRight size={16} className="text-accent" />
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

const Projects = () => {
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Portfolio</span>
          <h2 className="section-title">Things I've <span className="gradient-text">Built</span></h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            Real projects — from full-stack apps to AI-powered tools — built with purpose and care.
          </p>
        </AnimatedSection>

        {/* Featured */}
        <div className="mb-10">
          <AnimatedSection>
            <div className="flex items-center gap-2 mb-6">
              <Star size={14} className="text-amber-400" fill="currentColor" />
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Featured Projects</span>
            </div>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} delay={i * 80} featured />
            ))}
          </div>
        </div>

        {/* Others */}
        {others.length > 0 && (
          <div>
            <AnimatedSection>
              <div className="flex items-center gap-2 mb-6 mt-6">
                <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Other Projects</span>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((project, i) => (
                <ProjectCard key={project.id} project={project} delay={i * 80} />
              ))}
            </div>
          </div>
        )}

        {/* GitHub CTA */}
        <AnimatedSection className="mt-12 text-center">
          <a
            href="https://github.com/akshith-shetty27"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <GithubIcon size={15} />
            More on GitHub
            <ArrowRight size={14} />
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Projects;
