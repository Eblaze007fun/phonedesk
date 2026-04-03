import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Settings,
  Smartphone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { usePolling } from "../hooks/usePolling";
import ApiDocsPage from "./ApiDocsPage";
import CallLogsPage from "./CallLogsPage";
import DashboardHome from "./DashboardHome";
import InboxPage from "./InboxPage";
import OutboxPage from "./OutboxPage";
import SettingsPage from "./SettingsPage";

type Page = "dashboard" | "inbox" | "outbox" | "calls" | "api" | "settings";

interface MainAppProps {
  identifier: string;
  onBack: () => void;
}

export default function MainApp({ identifier, onBack }: MainAppProps) {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [messagesExpanded, setMessagesExpanded] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { smsData, callData, statsData, refetch } = usePolling(identifier);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await refetch();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  const inboxUnread = smsData.filter(
    (m) => m.direction === "in" && !m.isRead,
  ).length;

  const navItemClass = (page: Page) =>
    `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium w-full text-left transition-all ${
      activePage === page
        ? "bg-primary/15 text-primary"
        : "text-muted-foreground hover:bg-accent hover:text-foreground"
    }`;

  const subNavItemClass = (page: Page) =>
    `flex items-center gap-3 pl-7 pr-3 py-1.5 rounded-lg text-sm w-full text-left transition-all ${
      activePage === page
        ? "bg-primary/15 text-primary font-medium"
        : "text-muted-foreground hover:bg-accent hover:text-foreground"
    }`;

  const initials = identifier.slice(0, 2).toUpperCase() || "PD";

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Left Sidebar */}
      <aside className="w-60 flex-shrink-0 border-r border-border bg-sidebar flex flex-col">
        {/* Brand */}
        <div className="px-4 py-4 border-b border-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Smartphone className="w-4 h-4 text-primary" />
            </div>
            <span className="font-bold text-foreground text-base tracking-tight">
              PhoneDesk
            </span>
          </div>
        </div>

        {/* Nav */}
        <ScrollArea className="flex-1 px-2 py-3">
          <nav className="flex flex-col gap-0.5">
            <button
              type="button"
              className={navItemClass("dashboard")}
              onClick={() => setActivePage("dashboard")}
              data-ocid="nav.link"
            >
              <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
              Dashboard
            </button>

            <Separator className="my-2" />

            {/* Messages section — button for a11y */}
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground w-full text-left select-none hover:text-foreground transition-colors"
              onClick={() => setMessagesExpanded((v) => !v)}
            >
              <Mail className="w-3.5 h-3.5" />
              Messages
              {messagesExpanded ? (
                <ChevronDown className="w-3.5 h-3.5 ml-auto" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5 ml-auto" />
              )}
            </button>

            {messagesExpanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-col gap-0.5"
              >
                <button
                  type="button"
                  className={subNavItemClass("inbox")}
                  onClick={() => setActivePage("inbox")}
                  data-ocid="nav.link"
                >
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  Inbox
                  {inboxUnread > 0 && (
                    <span className="ml-auto text-[10px] font-bold bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">
                      {inboxUnread}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  className={subNavItemClass("outbox")}
                  onClick={() => setActivePage("outbox")}
                  data-ocid="nav.link"
                >
                  <Mail className="w-3.5 h-3.5 flex-shrink-0" />
                  Outbox
                </button>
              </motion.div>
            )}

            <button
              type="button"
              className={navItemClass("calls")}
              onClick={() => setActivePage("calls")}
              data-ocid="nav.link"
            >
              <Phone className="w-4 h-4 flex-shrink-0" />
              Call Logs
            </button>

            <button
              type="button"
              className={navItemClass("api")}
              onClick={() => setActivePage("api")}
              data-ocid="nav.link"
            >
              <BookOpen className="w-4 h-4 flex-shrink-0" />
              API Docs
            </button>

            <button
              type="button"
              className={navItemClass("settings")}
              onClick={() => setActivePage("settings")}
              data-ocid="nav.link"
            >
              <Settings className="w-4 h-4 flex-shrink-0" />
              Settings
            </button>
          </nav>
        </ScrollArea>

        {/* Bottom user block */}
        <div className="border-t border-border px-3 py-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-foreground truncate">
                {identifier}
              </div>
              <div className="text-[10px] text-muted-foreground">
                Active session
              </div>
            </div>
            <button
              type="button"
              onClick={onBack}
              data-ocid="nav.secondary_button"
              className="text-muted-foreground hover:text-destructive transition-colors"
              title="Change identifier"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="border-b border-border bg-card/40 backdrop-blur-sm px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-muted-foreground">
                Monitoring{" "}
                <span className="text-foreground font-medium font-mono">
                  {identifier}
                </span>
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleRefresh}
              data-ocid="topbar.primary_button"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1.5 rounded-md hover:bg-accent"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {activePage === "dashboard" && (
            <DashboardHome
              identifier={identifier}
              smsData={smsData}
              callData={callData}
              statsData={statsData}
              onNavigate={setActivePage}
            />
          )}
          {activePage === "inbox" && (
            <InboxPage
              identifier={identifier}
              smsData={smsData}
              callData={callData}
            />
          )}
          {activePage === "outbox" && (
            <OutboxPage
              identifier={identifier}
              smsData={smsData}
              callData={callData}
            />
          )}
          {activePage === "calls" && (
            <CallLogsPage identifier={identifier} callData={callData} />
          )}
          {activePage === "api" && <ApiDocsPage identifier={identifier} />}
          {activePage === "settings" && (
            <SettingsPage identifier={identifier} />
          )}
        </main>
      </div>
    </div>
  );
}
