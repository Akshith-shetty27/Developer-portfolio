import React, { useEffect, useRef } from "react";

// Animated SVG developer character — Akshith style: young AIML student, hoodie, dark theme
const DeveloperCharacter = () => {
  const screenRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    // Blinking cursor on laptop screen
    let visible = true;
    const interval = setInterval(() => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = visible ? "1" : "0";
        visible = !visible;
      }
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Outer glow ring */}
      <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-accent/5 blur-3xl animate-pulse" />
      <div className="absolute w-56 h-56 md:w-72 md:h-72 rounded-full border border-accent/10 animate-spin-slow" />

      {/* Floating badges */}
      <div className="absolute -top-6 -left-6 md:-left-10 glass-card px-3 py-2 animate-float border-accent/20 z-10">
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="text-green-400">▶</span>
          <span className="text-slate-300">npm run dev</span>
        </div>
      </div>

      <div className="absolute -bottom-4 -right-4 md:-right-10 glass-card px-3 py-2 animation-delay-300 animate-float border-accent/20 z-10">
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className="text-accent">⚛</span>
          <span className="text-slate-300">React + AI</span>
        </div>
      </div>

      <div className="absolute top-1/2 -right-2 md:-right-8 -translate-y-1/2 glass-card px-3 py-2 animation-delay-600 animate-float border-purple-500/20 z-10">
        <div className="text-xs font-mono text-purple-400">8.05 CGPA ✓</div>
      </div>

      {/* Main SVG character */}
      <svg
        viewBox="0 0 320 400"
        className="w-56 h-64 md:w-72 md:h-80 relative z-10 drop-shadow-2xl"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Defs */}
        <defs>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4C28A" />
            <stop offset="100%" stopColor="#D4965A" />
          </linearGradient>
          <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E2A4A" />
            <stop offset="100%" stopColor="#0F1628" />
          </linearGradient>
          <linearGradient id="laptopGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="100%" stopColor="#0d0d1a" />
          </linearGradient>
          <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F2027" />
            <stop offset="50%" stopColor="#203A43" />
            <stop offset="100%" stopColor="#2C5364" />
          </linearGradient>
          <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="white" stopOpacity="0.15" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#00D4FF" floodOpacity="0.15" />
          </filter>
          <radialGradient id="glowPulse" cx="50%" cy="50%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* === BODY / HOODIE === */}
        {/* Main hoodie body */}
        <path
          d="M80 220 C60 222 38 230 30 260 L20 340 L300 340 L290 260 C282 230 260 222 240 220 L220 215 C200 240 120 240 100 215 Z"
          fill="url(#hoodieGrad)"
          filter="url(#softShadow)"
        />
        {/* Hoodie front pocket */}
        <path
          d="M120 280 Q160 270 200 280 L205 320 Q160 330 115 320 Z"
          fill="#152038"
          stroke="#1e3050"
          strokeWidth="1"
        />
        {/* Pocket divider */}
        <line x1="160" y1="275" x2="160" y2="325" stroke="#1e3050" strokeWidth="1.5" />

        {/* Hoodie strings */}
        <path d="M148 215 Q143 240 140 260" stroke="#0a1020" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M172 215 Q177 240 180 260" stroke="#0a1020" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* === ARMS === */}
        {/* Left arm */}
        <path
          d="M80 220 C55 225 35 250 30 290 L50 295 C55 265 70 245 100 235 Z"
          fill="url(#hoodieGrad)"
        />
        {/* Left hand */}
        <ellipse cx="35" cy="300" rx="16" ry="10" fill="url(#skinGrad)" />

        {/* Right arm */}
        <path
          d="M240 220 C265 225 285 250 290 290 L270 295 C265 265 250 245 220 235 Z"
          fill="url(#hoodieGrad)"
        />
        {/* Right hand */}
        <ellipse cx="285" cy="300" rx="16" ry="10" fill="url(#skinGrad)" />

        {/* === NECK === */}
        <rect x="140" y="195" width="40" height="25" rx="8" fill="url(#skinGrad)" />

        {/* === HEAD === */}
        <ellipse cx="160" cy="155" rx="62" ry="68" fill="url(#skinGrad)" filter="url(#softShadow)" />

        {/* === HAIR === */}
        {/* Main hair shape — slightly messy student hair */}
        <path
          d="M100 130 C95 95 110 75 135 68 Q160 60 185 68 C210 75 225 95 220 130
             C215 110 205 100 195 108
             C185 95 175 90 160 90
             C145 90 135 95 125 108
             C115 100 105 110 100 130 Z"
          fill="#1A1008"
        />
        {/* Hair top tuft */}
        <path
          d="M130 75 C130 60 145 52 160 52 C175 52 190 60 190 75
             C185 68 175 65 160 65 C145 65 135 68 130 75 Z"
          fill="#1A1008"
        />
        {/* Side hair left */}
        <path d="M98 130 C95 115 97 100 102 95 C100 110 100 120 102 135 Z" fill="#1A1008" />
        {/* Side hair right */}
        <path d="M222 130 C225 115 223 100 218 95 C220 110 220 120 218 135 Z" fill="#1A1008" />

        {/* === FACE FEATURES === */}
        {/* Eyes */}
        <g>
          {/* Left eye */}
          <ellipse cx="138" cy="155" rx="10" ry="11" fill="white" />
          <circle cx="140" cy="156" r="6" fill="#2C1810" />
          <circle cx="141" cy="154" r="2" fill="white" />
          {/* Left eyebrow */}
          <path d="M126 140 Q138 135 150 140" stroke="#1A1008" strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Right eye */}
          <ellipse cx="182" cy="155" rx="10" ry="11" fill="white" />
          <circle cx="180" cy="156" r="6" fill="#2C1810" />
          <circle cx="181" cy="154" r="2" fill="white" />
          {/* Right eyebrow */}
          <path d="M170 140 Q182 135 194 140" stroke="#1A1008" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>

        {/* Nose */}
        <path d="M156 165 Q160 175 164 165" stroke="#C07840" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* Smile */}
        <path d="M144 185 Q160 198 176 185" stroke="#C07840" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* Ears */}
        <ellipse cx="98" cy="158" rx="10" ry="14" fill="url(#skinGrad)" />
        <ellipse cx="222" cy="158" rx="10" ry="14" fill="url(#skinGrad)" />
        <path d="M102 152 Q100 158 102 164" stroke="#C07840" strokeWidth="1.5" fill="none" />
        <path d="M218 152 Q220 158 218 164" stroke="#C07840" strokeWidth="1.5" fill="none" />

        {/* === LAPTOP === */}
        {/* Laptop base/keyboard */}
        <rect x="55" y="330" width="210" height="15" rx="4" fill="#2a2a3e" />
        {/* Laptop hinge */}
        <rect x="55" y="310" width="210" height="5" rx="2" fill="#1a1a2e" />

        {/* Laptop screen body */}
        <rect x="65" y="200" width="190" height="115" rx="8" fill="#1a1a2e" />
        {/* Screen bezel */}
        <rect x="70" y="205" width="180" height="105" rx="5" fill="url(#screenGrad)" ref={screenRef} />

        {/* Code on screen */}
        {/* Line 1 */}
        <rect x="78" y="213" width="60" height="4" rx="2" fill="#FF6B6B" opacity="0.8" />
        <rect x="142" y="213" width="40" height="4" rx="2" fill="#4FC3F7" opacity="0.6" />
        {/* Line 2 */}
        <rect x="82" y="222" width="30" height="4" rx="2" fill="#A5D6A7" opacity="0.7" />
        <rect x="116" y="222" width="50" height="4" rx="2" fill="#FFF176" opacity="0.6" />
        {/* Line 3 */}
        <rect x="86" y="231" width="70" height="4" rx="2" fill="#4FC3F7" opacity="0.8" />
        {/* Line 4 */}
        <rect x="82" y="240" width="20" height="4" rx="2" fill="#CE93D8" opacity="0.7" />
        <rect x="106" y="240" width="45" height="4" rx="2" fill="#A5D6A7" opacity="0.6" />
        <rect x="155" y="240" width="30" height="4" rx="2" fill="#FFF176" opacity="0.5" />
        {/* Line 5 */}
        <rect x="78" y="249" width="55" height="4" rx="2" fill="#FF6B6B" opacity="0.7" />
        {/* Line 6 */}
        <rect x="82" y="258" width="80" height="4" rx="2" fill="#4FC3F7" opacity="0.6" />
        {/* Line 7 */}
        <rect x="78" y="267" width="35" height="4" rx="2" fill="#A5D6A7" opacity="0.8" />
        <rect x="117" y="267" width="25" height="4" rx="2" fill="#CE93D8" opacity="0.5" />
        {/* Blinking cursor */}
        <rect x="78" y="276" width="6" height="8" rx="1" fill="#00D4FF" ref={cursorRef} />

        {/* Screen reflection */}
        <rect x="70" y="205" width="180" height="105" rx="5" fill="url(#glassShine)" />

        {/* Laptop glow under screen */}
        <ellipse cx="160" cy="312" rx="70" ry="8" fill="url(#glowPulse)" opacity="0.6" />

        {/* === ACCENT GLOW dots floating === */}
        <circle cx="50" cy="180" r="3" fill="#00D4FF" opacity="0.6">
          <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2s" repeatCount="indefinite" />
          <animate attributeName="cy" values="180;175;180" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="270" cy="170" r="2" fill="#FF6B6B" opacity="0.5">
          <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.5s" repeatCount="indefinite" />
          <animate attributeName="cy" values="170;164;170" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="40" cy="280" r="2.5" fill="#7B5EFF" opacity="0.4">
          <animate attributeName="opacity" values="0.4;0.1;0.4" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
};

export default DeveloperCharacter;
