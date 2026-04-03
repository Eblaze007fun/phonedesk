import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Phone, PhoneOutgoing } from "lucide-react";
import { motion } from "motion/react";
import type { CallLog, SmsMessage } from "../backend.d";
import {
  formatDuration,
  getInitials,
  nsToDate,
  timeAgo,
} from "../utils/timeUtils";

interface OutboxPageProps {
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
      data-ocid={`outbox.sms.item.${index + 1}`}
      className="flex gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
    >
      <div className="w-9 h-9 rounded-full bg-chart-2/15 text-chart-2 flex items-center justify-center text-xs font-bold flex-shrink-0">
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
    </motion.div>
  );
}

function CallRow({ call, index }: { call: CallLog; index: number }) {
  const date = nsToDate(call.timestamp);
  const initials = getInitials(call.contactName || call.phoneNumber);
  const durSecs = Number(call.durationSeconds);

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      data-ocid={`outbox.calls.item.${index + 1}`}
      className="flex gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-accent/30 transition-colors"
    >
      <div className="w-9 h-9 rounded-full bg-chart-2/15 text-chart-2 flex items-center justify-center text-xs font-bold flex-shrink-0">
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
          <PhoneOutgoing className="w-3.5 h-3.5 text-chart-2" />
          <span className="text-xs text-muted-foreground">
            Outgoing • {formatDuration(durSecs)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function OutboxPage({ smsData, callData }: OutboxPageProps) {
  const outboxSms = smsData.filter((m) => m.direction === "out");
  const outboxCalls = callData.filter((c) => c.direction === "out");

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Outbox</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Sent messages and dialed calls
        </p>
      </div>

      <div className="grid gap-6">
        <section>
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-chart-2" />
            <h2 className="text-sm font-semibold text-foreground">
              Sent Messages
            </h2>
            <span className="text-xs text-muted-foreground">
              ({outboxSms.length})
            </span>
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {outboxSms.length === 0 ? (
              <div
                data-ocid="outbox.sms.empty_state"
                className="p-10 text-center"
              >
                <MessageSquare className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">
                  No sent messages yet
                </p>
              </div>
            ) : (
              <ScrollArea className="max-h-96">
                {outboxSms.map((msg, i) => (
                  <SmsRow key={String(msg.id)} msg={msg} index={i} />
                ))}
              </ScrollArea>
            )}
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 mb-3">
            <Phone className="w-4 h-4 text-chart-2" />
            <h2 className="text-sm font-semibold text-foreground">
              Dialed Calls
            </h2>
            <span className="text-xs text-muted-foreground">
              ({outboxCalls.length})
            </span>
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            {outboxCalls.length === 0 ? (
              <div
                data-ocid="outbox.calls.empty_state"
                className="p-10 text-center"
              >
                <Phone className="w-10 h-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-sm text-muted-foreground">
                  No outgoing calls yet
                </p>
              </div>
            ) : (
              <ScrollArea className="max-h-80">
                {outboxCalls.map((call, i) => (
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
