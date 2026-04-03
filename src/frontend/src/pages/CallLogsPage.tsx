import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Phone, PhoneIncoming, PhoneOutgoing } from "lucide-react";
import type { CallLog } from "../backend.d";
import {
  formatDuration,
  getInitials,
  nsToDate,
  timeAgo,
} from "../utils/timeUtils";

interface CallLogsPageProps {
  identifier: string;
  callData: CallLog[];
}

export default function CallLogsPage({ callData }: CallLogsPageProps) {
  const sorted = [...callData].sort((a, b) =>
    Number(b.timestamp - a.timestamp),
  );

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">Call Logs</h1>
        <p className="text-sm text-muted-foreground mt-1">
          All incoming and outgoing calls
        </p>
      </div>

      <div
        className="rounded-xl border border-border bg-card overflow-hidden"
        data-ocid="calls.table"
      >
        {sorted.length === 0 ? (
          <div data-ocid="calls.empty_state" className="p-12 text-center">
            <Phone className="w-12 h-12 text-muted-foreground/20 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No call logs yet</p>
            <p className="text-xs text-muted-foreground/60 mt-1">
              Calls will appear here once your phone bridge is connected
            </p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground text-xs uppercase tracking-wider">
                  Contact
                </TableHead>
                <TableHead className="text-muted-foreground text-xs uppercase tracking-wider">
                  Number
                </TableHead>
                <TableHead className="text-muted-foreground text-xs uppercase tracking-wider">
                  Type
                </TableHead>
                <TableHead className="text-muted-foreground text-xs uppercase tracking-wider">
                  Time
                </TableHead>
                <TableHead className="text-muted-foreground text-xs uppercase tracking-wider">
                  Duration
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((call, i) => {
                const date = nsToDate(call.timestamp);
                const initials = getInitials(
                  call.contactName || call.phoneNumber,
                );
                const isIn = call.direction === "in";
                const isMissed = call.durationSeconds === 0n;
                const durSecs = Number(call.durationSeconds);
                const Icon = isIn ? PhoneIncoming : PhoneOutgoing;

                return (
                  <TableRow
                    key={String(call.id)}
                    data-ocid={`calls.row.${i + 1}`}
                    className="border-border hover:bg-accent/20"
                  >
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                            isMissed
                              ? "bg-destructive/15 text-destructive"
                              : isIn
                                ? "bg-primary/15 text-primary"
                                : "bg-chart-2/15 text-chart-2"
                          }`}
                        >
                          {initials}
                        </div>
                        <span className="text-sm font-medium text-foreground">
                          {call.contactName || "Unknown"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-sm text-muted-foreground">
                      {call.phoneNumber}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`gap-1 text-xs ${
                          isMissed
                            ? "border-destructive/40 text-destructive"
                            : isIn
                              ? "border-primary/40 text-primary"
                              : "border-chart-2/40 text-chart-2"
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        {isMissed ? "Missed" : isIn ? "Incoming" : "Outgoing"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {timeAgo(date)}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground font-mono">
                      {isMissed ? (
                        <span className="text-destructive">—</span>
                      ) : (
                        formatDuration(durSecs)
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
