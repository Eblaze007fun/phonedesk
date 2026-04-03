import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Shield, Smartphone, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface EntryPageProps {
  onEnter: (identifier: string) => void;
}

export default function EntryPage({ onEnter }: EntryPageProps) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    onEnter(value.trim() || "Unknown");
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="min-h-screen bg-background grid-bg relative overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute inset-0 scan-line pointer-events-none" />

      <div className="absolute top-0 left-0 w-28 h-28 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-0 right-0 w-28 h-28 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-0 left-0 w-28 h-28 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-0 right-0 w-28 h-28 border-r-2 border-b-2 border-primary/30" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md px-6 flex flex-col items-center gap-8"
      >
        <div className="flex flex-col items-center gap-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="w-16 h-16 rounded-2xl border border-primary/40 bg-card flex items-center justify-center pulse-glow"
          >
            <Smartphone className="w-7 h-7 text-primary" />
          </motion.div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground tracking-tight">
              PhoneDesk
            </h1>
            <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase font-mono">
              Remote Phone Monitor <span className="blink">_</span>
            </p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex gap-3 flex-wrap justify-center"
        >
          {[
            { icon: Zap, label: "Live Updates" },
            { icon: Globe, label: "Remote Access" },
            { icon: Shield, label: "Secure Bridge" },
          ].map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-card text-muted-foreground text-xs"
            >
              <Icon className="w-3 h-3" />
              {label}
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full rounded-xl border border-border bg-card p-6 flex flex-col gap-4 blue-glow-border"
        >
          <div>
            <label
              htmlFor="phone-input"
              className="text-xs text-muted-foreground uppercase tracking-widest block mb-2 font-mono"
            >
              Target Phone Number or Identifier
            </label>
            <input
              id="phone-input"
              data-ocid="entry.input"
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="e.g. +1 (555) 234-5678"
              onKeyDown={handleKey}
              className="w-full bg-background border border-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-all"
            />
          </div>
          <Button
            onClick={handleSubmit}
            data-ocid="entry.primary_button"
            className="w-full text-sm h-11 gap-2 font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Open Dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            Instant access — no verification required
          </p>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-6 text-xs text-muted-foreground/40 text-center">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-muted-foreground transition-colors"
        >
          Built with ♥ using caffeine.ai
        </a>
      </div>
    </div>
  );
}
