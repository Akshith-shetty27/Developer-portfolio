import React, { useState } from "react";
import AnimatedSection from "../components/AnimatedSection";
import { skills } from "../data";
import { useIntersection } from "../hooks/useIntersection";

const categories = ["All", "Frontend", "Backend", "AI/ML"];

const SkillBar = ({ level, color }) => {
  const [barRef, barVisible] = useIntersection();
  return (
    <div ref={barRef} className="w-full h-1.5 bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden mt-2">
      <div
        className="h-full rounded-full transition-all duration-1000 ease-out"
        style={{
          width: barVisible ? `${level}%` : "0%",
          background: `linear-gradient(90deg, ${color}90, ${color})`,
          transitionDelay: "200ms",
        }}
      />
    </div>
  );
};

const SkillCard = ({ skill, delay }) => {
  const [ref, visible] = useIntersection();
  const colorMap = { Frontend: "#00D4FF", Backend: "#FF6B6B", "AI/ML": "#7B5EFF" };
  const color = colorMap[skill.category] || "#00D4FF";

  return (
    <div
      ref={ref}
      className={`skill-card transition-all duration-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-1"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
        {skill.icon}
      </div>
      <div className="font-semibold text-sm text-center">{skill.name}</div>
      <div className="text-xs text-slate-400 font-mono">{skill.level}%</div>
      <SkillBar level={skill.level} color={color} />
    </div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? skills : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative overflow-hidden bg-slate-50/50 dark:bg-white/[0.02]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-12">
          <span className="tag mb-4 inline-block">Tech Stack</span>
          <h2 className="section-title">
            Tools & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            From pixel-perfect frontends to deep learning pipelines — here's what I work with.
          </p>
        </AnimatedSection>

        <AnimatedSection className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-accent text-slate-950 shadow-lg shadow-accent/30 scale-105"
                  : "glass-card text-slate-500 dark:text-slate-400 hover:border-accent/30 hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </AnimatedSection>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={i * 40} />
          ))}
        </div>

        <AnimatedSection className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 glass-card px-6 py-4 border-accent/20">
            <span className="text-2xl">🧠</span>
            <div className="text-left">
              <div className="font-semibold text-sm">Always learning</div>
              <div className="text-xs text-slate-400">Currently exploring: TypeScript, Docker, LLM integrations</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Skills;
