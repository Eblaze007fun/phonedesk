import { Settings, Smartphone, Wifi } from "lucide-react";

interface SettingsPageProps {
  identifier: string;
}

export default function SettingsPage({ identifier }: SettingsPageProps) {
  const backendUrl = `${window.location.origin}/api`;

  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Configuration and connection info
        </p>
      </div>

      {/* Connection Info */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Wifi className="w-4 h-4 text-primary" />
          <h2 className="text-base font-semibold text-foreground">
            Connection Info
          </h2>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Backend Endpoint
            </div>
            <div className="font-mono text-sm text-foreground bg-background rounded-lg px-3 py-2 border border-border">
              {backendUrl}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Monitored Identifier
            </div>
            <div className="font-mono text-sm text-foreground bg-background rounded-lg px-3 py-2 border border-border">
              {identifier}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
              Polling Interval
            </div>
            <div className="font-mono text-sm text-foreground bg-background rounded-lg px-3 py-2 border border-border">
              3000ms (3 seconds)
            </div>
          </div>
        </div>
      </section>

      {/* API Endpoints */}
      <section className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Settings className="w-4 h-4 text-primary" />
          <h2 className="text-base font-semibold text-foreground">
            Canister API Endpoints
          </h2>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 space-y-2 text-sm">
          <div className="flex gap-3">
            <span className="font-mono text-xs bg-primary/20 text-primary px-2 py-0.5 rounded">
              UPDATE
            </span>
            <span className="font-mono text-muted-foreground">
              pushSms(identifier, msg)
            </span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-xs bg-primary/20 text-primary px-2 py-0.5 rounded">
              UPDATE
            </span>
            <span className="font-mono text-muted-foreground">
              pushCall(identifier, call)
            </span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-xs bg-chart-2/20 text-chart-2 px-2 py-0.5 rounded">
              QUERY
            </span>
            <span className="font-mono text-muted-foreground">
              getSms(identifier)
            </span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-xs bg-chart-2/20 text-chart-2 px-2 py-0.5 rounded">
              QUERY
            </span>
            <span className="font-mono text-muted-foreground">
              getCalls(identifier)
            </span>
          </div>
          <div className="flex gap-3">
            <span className="font-mono text-xs bg-chart-2/20 text-chart-2 px-2 py-0.5 rounded">
              QUERY
            </span>
            <span className="font-mono text-muted-foreground">
              getStats(identifier)
            </span>
          </div>
        </div>
      </section>

      {/* About */}
      <section>
        <div className="rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground">
          <p>
            PhoneDesk runs on the Internet Computer blockchain. All data is
            stored in the backend canister. Configure your phone bridge from the
            API Docs page to start receiving live data.
          </p>
        </div>
      </section>

      <div className="mt-8 pt-4 border-t border-border text-xs text-muted-foreground/40 text-center">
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
