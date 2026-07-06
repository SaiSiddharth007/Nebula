import { AnimatePresence, motion } from "framer-motion";
import {
  BoxSelect,
  ChevronLeft,
  ChevronRight,
  FolderCheck,
  Mic,
  PenTool,
  Send,
  Upload,
} from "lucide-react";
import { useRef, useState } from "react";
import portrait from "@/assets/portrait.jpg";
import { NebulaMark } from "./Splash";

export function Workspace({ onBack }: { onBack: () => void }) {
  const [slider, setSlider] = useState(55);
  const [tool, setTool] = useState<"select" | "pen">("select");
  const [voiceOpen, setVoiceOpen] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const el = canvasRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setSlider(Math.max(2, Math.min(98, pct)));
  };

  return (
    <motion.div
      key="workspace"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45 }}
      className="absolute inset-0 flex flex-col overflow-hidden px-4 pt-14 pb-6"
    >
      {/* Voice dropdown */}
      <AnimatePresence>
        {voiceOpen && (
          <motion.div
            initial={{ y: -200, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -200, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 240 }}
            className="absolute inset-x-4 top-4 z-30 overflow-hidden rounded-3xl border border-white/15 bg-black/60 p-4 backdrop-blur-2xl"
            style={{
              boxShadow:
                "0 0 60px rgba(56,189,248,0.35), inset 0 0 30px rgba(168,85,247,0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <SiriWave />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-cyan-300">Listening...</p>
                <p className="truncate text-sm text-white">
                  Hey Nebula... What would you like to edit today, Siddhu?
                </p>
              </div>
              <button
                onClick={() => setVoiceOpen(false)}
                className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white/70 hover:bg-white/20"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top bar */}
      <div className="relative flex items-center justify-between">
        <button
          onClick={onBack}
          className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white backdrop-blur-md hover:bg-white/10"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex items-center gap-2">
          <NebulaMark size={22} />
          <span className="text-sm font-semibold tracking-wide text-white">Nebula</span>
        </div>
        <div className="w-9" />
      </div>

      {/* Canvas */}
      <div
        ref={canvasRef}
        className="relative mt-5 flex-1 select-none overflow-hidden rounded-2xl border border-white/15 bg-black/40 shadow-[0_20px_60px_-15px_rgba(168,85,247,0.5)]"
        onMouseMove={(e) => dragging.current && move(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchMove={(e) => move(e.touches[0].clientX)}
      >
        {/* Edited (right) full */}
        <img
          src={portrait}
          alt="Edited"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ filter: "saturate(1.4) contrast(1.15) hue-rotate(-10deg) brightness(1.05)" }}
        />
        {/* Original (left) clipped */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${slider}%` }}
        >
          <img
            src={portrait}
            alt="Original"
            className="h-full object-cover"
            style={{ width: `${(100 / slider) * 100}%`, maxWidth: "none" }}
          />
        </div>

        {/* Labels */}
        <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/90 backdrop-blur">
          Original
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-purple-500/80 to-pink-500/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          Edited
        </span>

        {/* SAM ring — over glasses (upper center) */}
        <div className="pointer-events-none absolute left-1/2 top-[32%] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.9, 0.5, 0.9] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="h-24 w-40 rounded-full border-2 border-cyan-400"
            style={{ boxShadow: "0 0 30px rgba(34,211,238,0.8), inset 0 0 20px rgba(34,211,238,0.5)" }}
          />
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-cyan-500/90 px-2 py-1 text-[10px] font-medium text-white shadow-lg">
            Highlight with Mobile SAM
            <div className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-cyan-500" />
          </div>
        </div>

        {/* Slider handle */}
        <div
          className="absolute top-0 h-full w-[2px] cursor-ew-resize bg-white/90 shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          style={{ left: `${slider}%` }}
          onMouseDown={() => (dragging.current = true)}
          onTouchStart={() => (dragging.current = true)}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 backdrop-blur-md">
            <ChevronLeft className="h-3 w-3 text-white" />
            <ChevronRight className="h-3 w-3 text-white" />
          </div>
        </div>
      </div>

      {/* Feature toggles */}
      <div
        className="mt-4 flex gap-2 overflow-x-auto pb-1"
        style={{ scrollbarWidth: "none" }}
      >
        {["Remove Background", "Replace Background", "Remove Object", "Replace Object"].map(
          (t, i) => (
            <button
              key={t}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium backdrop-blur-md transition hover:scale-105 ${
                i === 0
                  ? "border-purple-400/50 bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-white"
                  : "border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
              }`}
            >
              {t}
            </button>
          ),
        )}
      </div>

      {/* Bottom tool bar */}
      <div className="mt-4 rounded-2xl border border-white/15 bg-white/10 p-2 backdrop-blur-xl">
        <AnimatePresence mode="wait">
          {tool === "pen" ? (
            <motion.div
              key="prompt"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="flex items-center gap-2 px-2"
            >
              <input
                autoFocus
                placeholder="Prompt to Edit..."
                className="flex-1 bg-transparent py-2 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
              <button className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                <Send className="h-4 w-4" />
              </button>
              <button
                onClick={() => setTool("select")}
                className="px-2 text-xs text-white/60 hover:text-white"
              >
                Cancel
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="tools"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="flex items-center justify-around"
            >
              <ToolBtn icon={<Upload className="h-5 w-5" />} label="Upload" />
              <ToolBtn icon={<FolderCheck className="h-5 w-5" />} label="Drafts" />
              <ToolBtn
                icon={<BoxSelect className="h-5 w-5" />}
                label="Select"
                active
              />
              <ToolBtn
                icon={<PenTool className="h-5 w-5" />}
                label="Stylus"
                onClick={() => setTool("pen")}
              />
              <ToolBtn
                icon={<Mic className="h-5 w-5" />}
                label="Voice"
                onClick={() => setVoiceOpen((v) => !v)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function ToolBtn({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 rounded-xl px-3 py-2 transition ${
        active
          ? "bg-gradient-to-br from-purple-500/40 to-pink-500/40 text-white shadow-[0_0_20px_rgba(192,132,252,0.4)] ring-1 ring-white/20"
          : "text-white/60 hover:text-white"
      }`}
    >
      {icon}
      <span className="text-[10px]">{label}</span>
    </button>
  );
}

function SiriWave() {
  return (
    <div className="relative flex h-10 w-14 items-center justify-center">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.span
          key={i}
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            delay: i * 0.12,
            ease: "easeInOut",
          }}
          className="mx-[2px] block w-[3px] rounded-full bg-gradient-to-b from-cyan-300 to-purple-400"
          style={{ height: "100%", boxShadow: "0 0 8px rgba(103,232,249,0.8)" }}
        />
      ))}
    </div>
  );
}
