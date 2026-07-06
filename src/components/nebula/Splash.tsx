import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Splash() {
  const [text, setText] = useState("");
  const full = "_Imaginate|...";
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setText(full.slice(0, i));
      if (i >= full.length) clearInterval(id);
    }, 110);
    return () => clearInterval(id);
  }, []);

  const bubbles = Array.from({ length: 9 });

  return (
    <motion.div
      key="splash"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Bubbles */}
      <div className="pointer-events-none absolute inset-0">
        {bubbles.map((_, i) => {
          const size = 14 + ((i * 7) % 40);
          const left = (i * 41) % 100;
          const delay = (i * 0.6) % 4;
          const dur = 6 + ((i * 1.3) % 5);
          return (
            <motion.span
              key={i}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: -800, opacity: [0, 0.7, 0] }}
              transition={{ duration: dur, delay, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-0 rounded-full border border-white/30 bg-white/10 backdrop-blur-md"
              style={{
                width: size,
                height: size,
                left: `${left}%`,
                boxShadow: "inset 0 0 10px rgba(255,255,255,0.25)",
              }}
            />
          );
        })}
      </div>

      <div className="relative flex items-center gap-3">
        <NebulaMark size={56} />
        <h1 className="bg-gradient-to-r from-[#c084fc] via-[#e879f9] to-[#fcd34d] bg-clip-text text-5xl font-black tracking-tight text-transparent">
          Nebula
        </h1>
      </div>
      <p className="mt-6 font-mono text-sm text-white/70">
        {text}
        <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-white/80 align-middle" />
      </p>
    </motion.div>
  );
}

export function NebulaMark({ size = 32 }: { size?: number }) {
  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      aria-hidden
    >
      {/* Infinity */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ filter: "drop-shadow(0 0 8px rgba(216,180,254,0.6))" }}
      >
        <svg viewBox="0 0 64 32" className="h-full w-full">
          <defs>
            <linearGradient id="nbg" x1="0" x2="1">
              <stop offset="0%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#fcd34d" />
            </linearGradient>
          </defs>
          <path
            d="M16 16c0-6 8-10 14-4l4 4c6 6 14 2 14-4s-8-10-14-4l-4 4c-6 6-14 2-14-4"
            fill="none"
            stroke="url(#nbg)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {/* 4-point star */}
      <div className="absolute left-1/2 top-1/2 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-white to-transparent" />
        <div className="absolute top-1/2 left-0 h-[2px] w-full -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-white to-transparent" />
      </div>
    </div>
  );
}
