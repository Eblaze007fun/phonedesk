import { Button } from "@/components/ui/button";
import { Lock, ShieldOff } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const ACCESS_CODE = "fuckoff419";

interface LockPageProps {
  onUnlock: () => void;
}

export default function LockPage({ onUnlock }: LockPageProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const handleSubmit = () => {
    if (code === ACCESS_CODE) {
      onUnlock();
    } else {
      setError(true);
      setShake(true);
      setCode("");
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="min-h-screen bg-background grid-bg relative overflow-hidden flex flex-col items-center justify-center">
      <div className="absolute inset-0 scan-line pointer-events-none" />

      {/* Corner decorations */}
      <div className="absolute top-0 left-0 w-28 h-28 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-0 right-0 w-28 h-28 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-0 left-0 w-28 h-28 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-0 right-0 w-28 h-28 border-r-2 border-b-2 border-primary/30" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-sm px-6 flex flex-col items-center gap-8"
      >
        {/* Logo */}
        <div className="flex flex-col items-center gap-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="w-16 h-16 rounded-2xl border border-primary/40 bg-card flex items-center justify-center pulse-glow"
          >
            <Lock className="w-7 h-7 text-primary" />
          </motion.div>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-foreground tracking-tight">
              PhoneDesk
            </h1>
            <p className="text-xs text-muted-foreground mt-1 tracking-widest uppercase font-mono">
              Secure Access Required <span className="blink">_</span>
            </p>
          </div>
        </div>

        {/* Form card */}
        <motion.div
          animate={shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="w-full rounded-xl border border-border bg-card p-6 flex flex-col gap-4 blue-glow-border"
        >
          <div>
            <label
              htmlFor="lock-input"
              className="text-xs text-muted-foreground uppercase tracking-widest block mb-2 font-mono"
            >
              Access Code
            </label>
            <input
              id="lock-input"
              data-ocid="lock.input"
              type="password"
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setError(false);
              }}
              onKeyDown={handleKey}
              placeholder="Enter access code..."
              className={`w-full bg-background border rounded-lg px-3 py-2.5 font-mono text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 transition-all ${
                error
                  ? "border-destructive focus:ring-destructive/30"
                  : "border-input focus:ring-primary/30 focus:border-primary/60"
              }`}
            />
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-destructive mt-2 flex items-center gap-1 font-mono"
                data-ocid="lock.error_state"
              >
                <ShieldOff className="w-3 h-3" /> Invalid access code
              </motion.p>
            )}
          </div>
          <Button
            onClick={handleSubmit}
            data-ocid="lock.primary_button"
            className="w-full text-sm uppercase tracking-widest h-11 gap-2 font-medium bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Lock className="w-4 h-4" />
            Unlock Access
          </Button>
        </motion.div>

        <p className="text-xs text-muted-foreground/40 font-mono text-center">
          Unauthorized access is prohibited
        </p>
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
