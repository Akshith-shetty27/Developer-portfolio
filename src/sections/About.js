import React from "react";
import { MapPin, Mail, Phone, Code2, Zap, BookOpen } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import { personal, education } from "../data";

const StatCard = ({ value, label, icon }) => (
  <div className="glass-card p-5 text-center hover:border-accent/30 transition-all duration-300 hover:scale-105">
    <div className="text-2xl mb-1">{icon}</div>
    <div className="font-display font-bold text-2xl text-accent mb-1">{value}</div>
    <div className="text-xs text-slate-500 dark:text-slate-400">{label}</div>
  </div>
);

const About = () => {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">About Me</span>
          <h2 className="section-title">
            Code, AI & <span className="gradient-text">curiosity</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            A glimpse into who I am, what drives me, and the intersection of web development and machine learning.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left — Bio */}
          <div>
            <AnimatedSection direction="left">
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300 mb-6">
                {personal.bio}
              </p>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8">
                I believe great software is never just about making it work — it's about making it work
                <em> beautifully</em>. Whether I'm building a real-time Kanban board, wiring up Firebase auth,
                or training a CNN on image data, I bring the same energy: clean code, real results, and a
                commitment to learning fast.
              </p>

              <div className="flex flex-col gap-3 mb-8">
                {[
                  { icon: <MapPin size={15} />, label: personal.location },
                  { icon: <Mail size={15} />, label: personal.email },
                  { icon: <Phone size={15} />, label: personal.phone },
                  { icon: <Code2 size={15} />, label: "Open to internships & collaborative projects" },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                    <span className="text-accent">{icon}</span>
                    {label}
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <StatCard value="4" label="Projects Built" icon="🚀" />
                <StatCard value="8.05" label="CGPA" icon="⭐" />
                <StatCard value="3rd" label="Year B.Tech" icon="🎓" />
              </div>
            </AnimatedSection>
          </div>

          {/* Right — Education timeline */}
          <div>
            <AnimatedSection direction="right">
              <div className="flex items-center gap-3 mb-6">
                <BookOpen size={18} className="text-accent" />
                <h3 className="font-display font-bold text-xl">Education</h3>
              </div>

              <div className="relative">
                <div className="absolute left-[7px] top-3 bottom-3 w-px bg-gradient-to-b from-accent/50 to-transparent" />
                <div className="flex flex-col gap-6">
                  {education.map((edu, i) => (
                    <AnimatedSection key={i} delay={i * 120} direction="right">
                      <div className="flex gap-6">
                        <div className="relative mt-1.5 flex-shrink-0">
                          <div className="w-3.5 h-3.5 rounded-full bg-accent border-2 border-accent/40 shadow-sm shadow-accent/30" />
                        </div>
                        <div className="glass-card p-5 flex-1 hover:border-accent/20 transition-all">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <div>
                              <div className="font-semibold text-sm">{edu.degree}</div>
                              <div className="text-accent text-xs font-mono">{edu.institution}</div>
                            </div>
                            <span className="text-xs text-slate-400 font-mono whitespace-nowrap">{edu.period}</span>
                          </div>
                          <p className="text-sm text-slate-500 dark:text-slate-400">{edu.detail}</p>
                          <p className="text-xs text-slate-400 mt-1">📍 {edu.location}</p>
                        </div>
                      </div>
                    </AnimatedSection>
                  ))}
                </div>
              </div>

              {/* What I'm into */}
              <div className="mt-8 glass-card p-5 border-accent/10">
                <div className="flex items-center gap-2 mb-4">
                  <Zap size={16} className="text-accent" />
                  <span className="text-sm font-semibold">What I'm Into</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "⚛️  React ecosystem & hooks",
                    "🧠  Deep learning & CNNs",
                    "🔥  Firebase & real-time apps",
                    "🎨  UI/UX & clean design",
                    "⚡  Next.js & edge rendering",
                    "📦  Open source contributions",
                  ].map((item) => (
                    <div key={item} className="text-xs text-slate-500 dark:text-slate-400 font-mono">{item}</div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
