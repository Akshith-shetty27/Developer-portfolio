import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, Mail, CheckCircle, AlertCircle, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/SocialIcons";
import AnimatedSection from "../components/AnimatedSection";
import { personal, social, emailjsConfig } from "../data";

const ContactInfo = ({ icon, label, value, href }) => (
  <a
    href={href}
    className="flex items-center gap-4 glass-card p-4 hover:border-accent/30 hover:scale-[1.02] transition-all duration-200 group"
    target={href?.startsWith("http") ? "_blank" : undefined}
    rel="noopener noreferrer"
  >
    <div className="p-2.5 rounded-xl bg-accent/10 text-accent border border-accent/20 group-hover:bg-accent/20 transition-colors">
      {icon}
    </div>
    <div>
      <div className="text-xs text-slate-400 mb-0.5">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  </a>
);

const Contact = () => {
  const formRef = useRef();
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, formRef.current, emailjsConfig.publicKey);
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 " +
    "focus:outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/10 " +
    "placeholder:text-slate-400 transition-all duration-200";

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-slate-50/50 dark:bg-white/[0.02]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-accent/5 blur-3xl rounded-full" />

      <div className="max-w-6xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <span className="tag mb-4 inline-block">Contact</span>
          <h2 className="section-title">Let's <span className="gradient-text">connect</span></h2>
          <p className="text-slate-500 dark:text-slate-400 mt-4 max-w-xl mx-auto">
            Looking to hire an intern, collaborate on a project, or just say hi? My inbox is open.
          </p>
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left */}
          <div className="lg:col-span-2">
            <AnimatedSection direction="left">
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
                I'm actively seeking internship opportunities and interesting projects to collaborate on.
                Whether it's frontend, full-stack, or something with an AI twist — let's talk.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                <ContactInfo icon={<Mail size={16} />} label="Email" value={personal.email} href={`mailto:${personal.email}`} />
                <ContactInfo icon={<Phone size={16} />} label="Phone" value={personal.phone} href={`tel:${personal.phone}`} />
                <ContactInfo icon={<MapPin size={16} />} label="Location" value={personal.location} href="#" />
              </div>
              <div className="flex items-center gap-3">
                {[
                  { icon: <GithubIcon size={16} />, href: social.github, label: "GitHub" },
                  { icon: <LinkedinIcon size={16} />, href: social.linkedin, label: "LinkedIn" },
                ].map(({ icon, href, label }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                    className="p-3 glass-card hover:border-accent/30 hover:text-accent hover:scale-110 transition-all duration-200">
                    {icon}
                  </a>
                ))}
              </div>
              <div className="mt-8 glass-card p-4 border-accent/20">
                <div className="flex items-center gap-3">
                  <div className="glow-dot" />
                  <div>
                    <div className="text-sm font-semibold">Actively seeking</div>
                    <div className="text-xs text-slate-400">internships & part-time roles</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right */}
          <div className="lg:col-span-3">
            <AnimatedSection direction="right">
              <form ref={formRef} onSubmit={handleSubmit} className="glass-card p-7 flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-1.5 text-slate-500 dark:text-slate-400">Your Name</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Jane Smith" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5 text-slate-500 dark:text-slate-400">Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="jane@company.com" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5 text-slate-500 dark:text-slate-400">Subject</label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} required placeholder="Internship opportunity / Project collaboration" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5 text-slate-500 dark:text-slate-400">Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me about the opportunity or what you'd like to build..." className={`${inputClass} resize-none`} />
                </div>
                {status === "success" && (
                  <div className="flex items-center gap-2 text-sm text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                    <CheckCircle size={15} /> Message sent! I'll get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                    <AlertCircle size={15} /> Something went wrong. Please try again or email directly.
                  </div>
                )}
                <button type="submit" disabled={status === "loading"} className="btn-primary justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100">
                  {status === "loading" ? (
                    <><div className="w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin" />Sending...</>
                  ) : (
                    <><Send size={15} />Send Message</>
                  )}
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
