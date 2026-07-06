import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Home } from "./Home";
import { Profile } from "./Profile";
import { Splash } from "./Splash";
import { Workspace } from "./Workspace";

type View = "splash" | "home" | "workspace" | "profile";

export function NebulaApp() {
  const [view, setView] = useState<View>("splash");
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (view === "splash") {
      const t = setTimeout(() => setView("home"), 3500);
      return () => clearTimeout(t);
    }
  }, [view]);

  const openUpload = () => fileInputRef.current?.click();

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setView("workspace");
    }
    e.target.value = "";
  };

  const navigate = (v: "home" | "profile") => setView(v);

  return (
    <div className="min-h-screen w-full bg-[#0a0212]">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
      <div className="relative mx-auto h-screen w-full max-w-[430px] overflow-hidden bg-gradient-to-br from-[#1a0525] via-[#4a154b] to-[#120318]">
        <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-purple-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-40 h-72 w-72 rounded-full bg-pink-600/20 blur-3xl" />

        <AnimatePresence mode="wait">
          {view === "splash" && <Splash key="v1" />}
          {view === "home" && (
            <Home
              key="v2"
              onUpload={openUpload}
              onNavigate={navigate}
            />
          )}
          {view === "workspace" && (
            <Workspace key="v3" onBack={() => setView("home")} />
          )}
          {view === "profile" && (
            <Profile
              key="v4"
              onBack={() => setView("home")}
              onNavigate={navigate}
              onUpload={openUpload}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
