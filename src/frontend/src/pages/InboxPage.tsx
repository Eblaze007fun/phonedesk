import { ScrollArea } from "@/components/ui/scroll-area";
import { Circle, MessageSquare, Phone, PhoneIncoming } from "lucide-react";
import { motion } from "motion/react";
import type { CallLog, SmsMessage } from "../backend.d";
import {
  formatDuration,
  getInitials,
  nsToDate,
  timeAgo,
} from "../utils/timeUtils";

interface InboxPageProps {
  identifier: string;
  smsData: SmsMessage[];
  callData: CallLog[];
}

function SmsRow({ msg, index }: { msg: SmsMessage; index: number }) {
  const date = nsToDate(msg.timestamp);
  const initials = getInitials(msg.contactName || msg.phoneNumber);

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      data-ocid={`inbox.sms.item.${index + 1}`}
      className="flex gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
    >
      <div className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center text-xs font-bold flex-shrink-0">
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-foreground truncate">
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
        <p className="text-sm text-muted-foreground mt-1">{msg.body}</p>
      </div>
      {!msg.isRead && (
        <Circle className="w-2 h-2 fill-primary text-primary flex-shrink-0 mt-2" />
      )}
    </motion.div>
  );
}

function CallRow({ call, index }: { call: CallLog; index: number }) {
  const date = nsToDate(call.timestamp);
  const initials = getInitials(call.contactName || call.phoneNumber);
  const isMissed = call.durationSeconds === 0n;
  const durSecs = Number(call.durationSeconds);

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      data-ocid={`inbox.calls.item.${index + 1}`}
      className="flex gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
          isMissed
            ? "bg-destructive/15 text-destructive"
            : "bg-primary/15 text-primary"
        }`}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-foreground truncate">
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
        <div className="flex items-center gap-2 mt-1">
          <PhoneIncoming
            className={`w-3.5 h-3.5 ${isMissed ? "text-destructive" : "text-primary"}`}
          />
          <span
            className={`text-xs ${isMissed ? "text-destructive" : "text-muted-foreground"}`}
          >
            {isMissed ? "Missed call" : `Incoming • ${formatDuration(durSecs)}`}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function InboxPage({ smsData, callData }: InboxPageProps) {
  const inboxSms = smsData.filter((m) => m.direction === "in");
  const inboxCalls = callData.filter((c) => c.direction === "in");
  const unreadCount = inboxSms.filter((m) => !m.isRead).length;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Inbox</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Received messages and incoming calls
        </p>
      </div>

      <div className="grid gap-6">
        {/* SMS Inbox */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">Messages</h2>
            <span className="text-xs text-muted-foreground">
              ({inboxSms.length})
            </span>
            {unreadCount > 0 && (
              <span className="ml-1 text-[10px] font-bold bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">
                {unreadCount} unread
              </span>
            )}
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {inboxSms.length === 0 ? (
              <div
                data-ocid="inbox.sms.empty_state"
                className="p-10 text-center"
              >
                <MessageSquare className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">
                  No incoming messages yet
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Waiting for phone bridge to connect
                </p>
              </div>
            ) : (
              <ScrollArea className="max-h-96">
                {inboxSms.map((msg, i) => (
                  <SmsRow key={String(msg.id)} msg={msg} index={i} />
                ))}
              </ScrollArea>
            )}
          </div>
        </section>

        {/* Calls Inbox */}
        <section>
          <div className="flex items-center gap-2 mb-3">
            <Phone className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-semibold text-foreground">
              Received Calls
            </h2>
            <span className="text-xs text-muted-foreground">
              ({inboxCalls.length})
            </span>
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {inboxCalls.length === 0 ? (
              <div
                data-ocid="inbox.calls.empty_state"
                className="p-10 text-center"
              >
                <Phone className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">
                  No incoming calls yet
                </p>
              </div>
            ) : (
              <ScrollArea className="max-h-80">
                {inboxCalls.map((call, i) => (
                  <CallRow key={String(call.id)} call={call} index={i} />
                ))}
              </ScrollArea>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
