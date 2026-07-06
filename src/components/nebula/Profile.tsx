import { motion } from "framer-motion";
import {
  Bell,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Home as HomeIcon,
  LogOut,
  Palette,
  Settings,
  Shield,
  Sparkles,
  User,
} from "lucide-react";

type NavTarget = "home" | "profile";

export function Profile({
  onBack,
  onNavigate,
  onUpload,
}: {
  onBack: () => void;
  onNavigate: (v: NavTarget) => void;
  onUpload: () => void;
}) {
  return (
    <motion.div
      key="profile"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35 }}
      className="absolute inset-0 flex flex-col overflow-hidden px-5 pt-14 pb-28"
    >
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/10 transition hover:bg-black/70"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-white">Profile</h1>
        <button
          className="grid h-10 w-10 place-items-center rounded-full bg-black/50 text-white ring-1 ring-white/10 transition hover:bg-black/70"
          aria-label="Settings"
        >
          <Settings className="h-5 w-5" />
        </button>
      </div>

      {/* Identity */}
      <div className="mt-6 flex flex-col items-center text-center">
        <div className="relative">
          <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#ec4899] text-3xl font-bold text-white shadow-[0_10px_40px_-5px_rgba(232,121,249,0.7)]">
            S
          </div>
          <div className="absolute -bottom-1 -right-1 grid h-7 w-7 place-items-center rounded-full bg-black/70 ring-2 ring-[#1a0525]">
            <Sparkles className="h-3.5 w-3.5 text-[#e879f9]" />
          </div>
        </div>
        <div className="mt-3 text-lg font-semibold text-white">Siddhu</div>
        <div className="text-xs text-slate-400">siddhu@nebula.app</div>
        <div className="mt-3 rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 ring-1 ring-white/15">
          ✨ Pro Member · Unlimited credits
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {[
          { label: "Edits", value: "128" },
          { label: "Drafts", value: "12" },
          { label: "Exports", value: "94" },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center backdrop-blur-md"
          >
            <div className="text-lg font-bold text-white">{s.value}</div>
            <div className="mt-0.5 text-[10px] uppercase tracking-wide text-slate-400">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* Menu */}
      <div className="mt-5 flex flex-col gap-2 overflow-y-auto">
        <MenuRow icon={<CreditCard className="h-4 w-4" />} label="Billing & Plans" />
        <MenuRow icon={<Palette className="h-4 w-4" />} label="Appearance" />
        <MenuRow icon={<Bell className="h-4 w-4" />} label="Notifications" />
        <MenuRow icon={<Shield className="h-4 w-4" />} label="Privacy & Security" />
        <MenuRow icon={<LogOut className="h-4 w-4" />} label="Sign out" danger />
      </div>

      {/* Bottom Nav */}
      <BottomNav active="profile" onNavigate={onNavigate} onUpload={onUpload} />
    </motion.div>
  );
}

function MenuRow({
  icon,
  label,
  danger,
}: {
  icon: React.ReactNode;
  label: string;
  danger?: boolean;
}) {
  return (
    <button
      className={`flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left backdrop-blur-md transition hover:bg-white/10 ${
        danger ? "text-rose-300" : "text-white"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="grid h-8 w-8 place-items-center rounded-lg bg-white/10 ring-1 ring-white/10">
          {icon}
        </div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <ChevronRight className="h-4 w-4 text-white/40" />
    </button>
  );
}

export function BottomNav({
  active,
  onNavigate,
  onUpload,
}: {
  active: "home" | "profile";
  onNavigate: (v: NavTarget) => void;
  onUpload: () => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
      <div className="pointer-events-auto relative flex w-[80%] items-center justify-between rounded-full border border-white/15 bg-white/10 px-8 py-3 backdrop-blur-xl">
        <button
          onClick={() => onNavigate("home")}
          className={`grid h-10 w-10 place-items-center rounded-full transition ${
            active === "home" ? "text-white" : "text-white/50 hover:text-white"
          }`}
          aria-label="Home"
        >
          <HomeIcon className="h-5 w-5" />
        </button>
        <div className="w-16" />
        <button
          onClick={() => onNavigate("profile")}
          className={`grid h-10 w-10 place-items-center rounded-full transition ${
            active === "profile" ? "text-white" : "text-white/50 hover:text-white"
          }`}
          aria-label="Profile"
        >
          <User className="h-5 w-5" />
        </button>
        <button
          onClick={onUpload}
          className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-[#c084fc] via-[#e879f9] to-[#f472b6] shadow-[0_10px_40px_-5px_rgba(232,121,249,0.7)] ring-4 ring-[#1a0525] transition hover:scale-105 active:scale-95"
          aria-label="Create — Upload image"
        >
          <Sparkles className="h-6 w-6 text-white" />
        </button>
      </div>
    </div>
  );
}
