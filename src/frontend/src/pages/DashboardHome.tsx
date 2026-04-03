import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  Circle,
  MessageSquare,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  TrendingUp,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import type { CallLog, SmsMessage, Stats } from "../backend.d";
import {
  formatDuration,
  getInitials,
  nsToDate,
  timeAgo,
} from "../utils/timeUtils";

type Page = "dashboard" | "inbox" | "outbox" | "calls" | "api" | "settings";

interface DashboardHomeProps {
  identifier: string;
  smsData: SmsMessage[];
  callData: CallLog[];
  statsData: Stats | null;
  onNavigate: (page: Page) => void;
}

function SmsRow({ msg, index }: { msg: SmsMessage; index: number }) {
  const date = nsToDate(msg.timestamp);
  const initials = getInitials(msg.contactName || msg.phoneNumber);
  const isIn = msg.direction === "in";

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      data-ocid={`sms.item.${index + 1}`}
      className="flex gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-accent/30 transition-colors cursor-pointer"
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
          isIn ? "bg-primary/15 text-primary" : "bg-chart-2/15 text-chart-2"
        }`}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-foreground truncate">
            {msg.contactName || msg.phoneNumber}
          </span>
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {timeAgo(date)}
          </span>
        </div>
        {msg.contactName && (
          <div className="text-xs text-muted-foreground font-mono">
            {msg.phoneNumber}
          </div>
        )}
        <p className="text-sm text-muted-foreground truncate mt-0.5">
          {msg.body}
        </p>
      </div>
      {!msg.isRead && isIn && (
        <Circle className="w-2 h-2 fill-primary text-primary flex-shrink-0 mt-2" />
      )}
    </motion.div>
  );
}

function CallRow({ call, index }: { call: CallLog; index: number }) {
  const date = nsToDate(call.timestamp);
  const initials = getInitials(call.contactName || call.phoneNumber);
  const isIn = call.direction === "in";
  const isMissed = call.durationSeconds === 0n;
  const Icon = isIn ? PhoneIncoming : PhoneOutgoing;
  const durSecs = Number(call.durationSeconds);

  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      data-ocid={`calls.item.${index + 1}`}
      className="flex gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
          isMissed
            ? "bg-destructive/15 text-destructive"
            : isIn
              ? "bg-primary/15 text-primary"
              : "bg-chart-2/15 text-chart-2"
        }`}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-foreground truncate">
            {call.contactName || call.phoneNumber}
          </span>
          <span className="text-xs text-muted-foreground flex-shrink-0">
            {timeAgo(date)}
          </span>
        </div>
        {call.contactName && (
          <div className="text-xs text-muted-foreground font-mono">
            {call.phoneNumber}
          </div>
        )}
        <div className="flex items-center gap-2 mt-0.5">
          <Icon
            className={`w-3 h-3 ${
              isMissed
                ? "text-destructive"
                : isIn
                  ? "text-primary"
                  : "text-chart-2"
            }`}
          />
          <span
            className={`text-xs ${
              isMissed ? "text-destructive" : "text-muted-foreground"
            }`}
          >
            {isMissed ? "Missed" : isIn ? "Incoming" : "Outgoing"} •{" "}
            {formatDuration(durSecs)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardHome({
  identifier,
  smsData,
  callData,
  statsData,
  onNavigate,
}: DashboardHomeProps) {
  const inboxSms = smsData.filter((m) => m.direction === "in");
  const outboxSms = smsData.filter((m) => m.direction === "out");
  const inboxCalls = callData.filter((c) => c.direction === "in");
  const outboxCalls = callData.filter((c) => c.direction === "out");
  const unreadCount = inboxSms.filter((m) => !m.isRead).length;

  const todayInSms = inboxSms.filter(
    (m) => Date.now() - Number(m.timestamp / 1_000_000n) < 86400000,
  ).length;
  const todayInCalls = inboxCalls.filter(
    (c) => Date.now() - Number(c.timestamp / 1_000_000n) < 86400000,
  ).length;
  const missedCalls = callData.filter(
    (c) => c.durationSeconds === 0n && c.direction === "in",
  ).length;

  return (
    <div className="flex gap-0 h-full">
      {/* Main column */}
      <div className="flex-1 min-w-0 overflow-auto">
        <div className="p-6">
          {/* Page title */}
          <div className="mb-6">
            <h1 className="text-2xl font-semibold text-foreground">
              Dashboard{" "}
              <span className="text-muted-foreground font-normal text-lg">
                — Communications Overview
              </span>
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time monitoring for{" "}
              <span className="font-mono text-foreground">{identifier}</span>
            </p>
          </div>

          {/* Hero gradient card */}
          <div className="hero-gradient rounded-xl p-6 mb-6 relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 70% 50%, white 0%, transparent 60%)",
              }}
            />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Wifi className="w-4 h-4 text-white/80" />
                <span className="text-white/80 text-sm font-medium uppercase tracking-widest">
                  Live Bridge
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Phone Bridge Active
              </h2>
              <div className="flex gap-6">
                <div>
                  <div className="text-white/60 text-xs uppercase tracking-wider">
                    Total SMS
                  </div>
                  <div className="text-white text-2xl font-bold">
                    {statsData ? Number(statsData.smsCount) : smsData.length}
                  </div>
                </div>
                <div>
                  <div className="text-white/60 text-xs uppercase tracking-wider">
                    Total Calls
                  </div>
                  <div className="text-white text-2xl font-bold">
                    {statsData ? Number(statsData.callCount) : callData.length}
                  </div>
                </div>
                <div>
                  <div className="text-white/60 text-xs uppercase tracking-wider">
                    Unread
                  </div>
                  <div className="text-white text-2xl font-bold">
                    {unreadCount}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Inbox / Outbox tabs */}
          <Tabs defaultValue="inbox" className="mb-4">
            <TabsList className="bg-card border border-border mb-4">
              <TabsTrigger
                value="inbox"
                data-ocid="dashboard.tab"
                className="gap-2 data-[state=active]:text-primary"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Inbox
                {unreadCount > 0 && (
                  <Badge className="h-4 min-w-4 px-1 text-[10px] bg-primary text-primary-foreground">
                    {unreadCount}
                  </Badge>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="outbox"
                data-ocid="dashboard.tab"
                className="gap-2 data-[state=active]:text-primary"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Outbox
              </TabsTrigger>
              <TabsTrigger
                value="calls"
                data-ocid="dashboard.tab"
                className="gap-2 data-[state=active]:text-primary"
              >
                <Phone className="w-3.5 h-3.5" />
                Calls
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inbox" className="mt-0">
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    Recent Inbox
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate("inbox")}
                    className="text-xs text-primary hover:underline flex items-center gap-1"
                    data-ocid="dashboard.link"
                  >
                    View all <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                {inboxSms.length === 0 ? (
                  <div data-ocid="sms.empty_state" className="p-8 text-center">
                    <MessageSquare className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No incoming messages yet
                    </p>
                    <p className="text-xs text-muted-foreground/60 mt-1">
                      Waiting for phone bridge connection
                    </p>
                  </div>
                ) : (
                  <ScrollArea className="max-h-72">
                    {inboxSms.slice(0, 5).map((msg, i) => (
                      <SmsRow key={String(msg.id)} msg={msg} index={i} />
                    ))}
                  </ScrollArea>
                )}
              </div>
            </TabsContent>

            <TabsContent value="outbox" className="mt-0">
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    Sent Messages
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate("outbox")}
                    className="text-xs text-primary hover:underline flex items-center gap-1"
                    data-ocid="dashboard.link"
                  >
                    View all <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                {outboxSms.length === 0 ? (
                  <div data-ocid="sms.empty_state" className="p-8 text-center">
                    <MessageSquare className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No sent messages yet
                    </p>
                  </div>
                ) : (
                  <ScrollArea className="max-h-72">
                    {outboxSms.slice(0, 5).map((msg, i) => (
                      <SmsRow key={String(msg.id)} msg={msg} index={i} />
                    ))}
                  </ScrollArea>
                )}
              </div>
            </TabsContent>

            <TabsContent value="calls" className="mt-0">
              <div className="rounded-xl border border-border bg-card overflow-hidden">
                <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-foreground">
                    Recent Calls
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate("calls")}
                    className="text-xs text-primary hover:underline flex items-center gap-1"
                    data-ocid="dashboard.link"
                  >
                    View all <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                {callData.length === 0 ? (
                  <div
                    data-ocid="calls.empty_state"
                    className="p-8 text-center"
                  >
                    <Phone className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      No calls logged yet
                    </p>
                  </div>
                ) : (
                  <ScrollArea className="max-h-72">
                    {callData.slice(0, 5).map((call, i) => (
                      <CallRow key={String(call.id)} call={call} index={i} />
                    ))}
                  </ScrollArea>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Right rail */}
      <aside className="w-64 flex-shrink-0 border-l border-border p-4 flex flex-col gap-4 overflow-auto">
        {/* Today's activity */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              Today's Activity
            </h3>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MessageSquare className="w-3.5 h-3.5" />
                SMS Received
              </div>
              <span className="text-sm font-semibold text-foreground">
                {todayInSms}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <PhoneIncoming className="w-3.5 h-3.5" />
                Calls Received
              </div>
              <span className="text-sm font-semibold text-foreground">
                {todayInCalls}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <PhoneOutgoing className="w-3.5 h-3.5" />
                Calls Dialed
              </div>
              <span className="text-sm font-semibold text-foreground">
                {
                  outboxCalls.filter(
                    (c) =>
                      Date.now() - Number(c.timestamp / 1_000_000n) < 86400000,
                  ).length
                }
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-3.5 h-3.5 text-destructive" />
                Missed
              </div>
              <span className="text-sm font-semibold text-destructive">
                {missedCalls}
              </span>
            </div>
          </div>
        </div>

        {/* API Status */}
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="flex items-center gap-2 mb-3">
            <Wifi className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">
              API Status
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Backend</span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span className="text-xs text-success">Online</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Polling</span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-xs text-success">3s interval</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Bridge</span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-chart-5" />
                <span className="text-xs text-muted-foreground">Waiting</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("api")}
            className="mt-3 w-full text-xs text-primary hover:underline text-left flex items-center gap-1"
            data-ocid="api.link"
          >
            View setup guide <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Unread badge */}
        {unreadCount > 0 && (
          <div className="rounded-xl border border-primary/30 bg-primary/10 p-4">
            <div className="flex items-center gap-2">
              <Circle className="w-2 h-2 fill-primary text-primary" />
              <p className="text-sm text-foreground font-medium">
                {unreadCount} unread
              </p>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Tap inbox to read messages
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
