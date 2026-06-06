import React, { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

const Loader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [line, setLine] = useState(0);

  const lines = [
    "Loading Akshith's Portfolio...",
    "Rendering components...",
    "Optimizing assets...",
    "Ready!",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(timer); setTimeout(onDone, 300); return 100; }
        return p + 2;
      });
    }, 20);
    const lineTimer = setInterval(() => setLine((l) => Math.min(l + 1, lines.length - 1)), 400);
    return () => { clearInterval(timer); clearInterval(lineTimer); };
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 mb-6 animate-pulse-glow">
          <Terminal className="text-accent" size={28} />
        </div>
        <div className="font-display font-bold text-2xl text-white mb-1">
          Akshith<span className="text-accent">.dev</span>
        </div>
        <div className="font-mono text-xs text-slate-500 mb-6 h-4">{lines[line]}</div>
        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden mx-auto">
          <div
            className="h-full bg-gradient-to-r from-accent/60 to-accent rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="font-mono text-xs text-slate-600 mt-2">{progress}%</div>
      </div>
    </div>
  );
};

export default Loader;
