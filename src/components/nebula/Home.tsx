import { motion } from "framer-motion";
import { CheckCircle2, FolderCheck, ImagePlus } from "lucide-react";
import { BottomNav } from "./Profile";

export function Home({
  onUpload,
  onNavigate,
}: {
  onUpload: () => void;
  onNavigate: (v: "home" | "profile") => void;
}) {
  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45 }}
      className="absolute inset-0 flex flex-col overflow-hidden px-5 pt-14 pb-28"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold leading-tight text-white">
            Good Evening{" "}
            <span className="bg-gradient-to-r from-[#c084fc] to-[#ec4899] bg-clip-text text-transparent">
              Siddhu!
            </span>
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Welcome to your editing ecosystem.
            <br />
            Your personal design hub.
          </p>
        </div>
        <button
          onClick={() => onNavigate("profile")}
          className="shrink-0 rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white ring-1 ring-white/10 transition hover:bg-black/80"
        >
          View History
        </button>
      </div>

      {/* Marquee */}
      <div
        className="relative mt-6 overflow-hidden rounded-full border border-white/10 bg-white/5 py-2 backdrop-blur-md"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        }}
      >
        <motion.div
          className="flex whitespace-nowrap text-xs font-medium text-white/80"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        >
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="px-6">
              • Edit images with AI • Features with AI • Edit images with AI • Features with AI
            </span>
          ))}
        </motion.div>
      </div>

      {/* Cards */}
      <div className="mt-6 flex flex-col gap-4">
        <ActionCard
          title="Upload image"
          subtitle="Select a photo to begin editing"
          icon={<ImagePlus className="h-6 w-6 text-white" />}
          onClick={onUpload}
          gradient
        />
        <ActionCard
          title="Drafts"
          subtitle="Review and continue your saved designs"
          icon={
            <div className="relative">
              <FolderCheck className="h-6 w-6 text-white" />
              <CheckCircle2 className="absolute -bottom-1 -right-1 h-3 w-3 text-emerald-400" />
            </div>
          }
          onClick={() => onNavigate("profile")}
        />
      </div>

      <BottomNav active="home" onNavigate={onNavigate} onUpload={onUpload} />
    </motion.div>
  );
}

function ActionCard({
  title,
  subtitle,
  icon,
  onClick,
  gradient,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onClick?: () => void;
  gradient?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-5 text-left backdrop-blur-md transition hover:bg-white/15"
    >
      <div
        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
          gradient
            ? "bg-gradient-to-br from-[#a855f7] to-[#ec4899]"
            : "bg-white/10 ring-1 ring-white/20"
        }`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-base font-semibold text-white">{title}</div>
        <div className="mt-0.5 text-xs text-slate-400">{subtitle}</div>
      </div>
    </motion.button>
  );
}
