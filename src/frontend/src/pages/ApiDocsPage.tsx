import { BookOpen, Copy } from "lucide-react";
import { useState } from "react";

interface ApiDocsPageProps {
  identifier: string;
}

function CodeBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="relative">
      {label && (
        <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5">
          {label}
        </div>
      )}
      <div className="bg-background rounded-lg border border-border overflow-hidden">
        <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-card">
          <span className="text-xs text-muted-foreground font-mono">JSON</span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <Copy className="w-3 h-3" />
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre className="p-4 text-xs font-mono text-foreground overflow-x-auto leading-relaxed whitespace-pre">
          {code}
        </pre>
      </div>
    </div>
  );
}

const SMS_PAYLOAD = `// POST to: pushSms(identifier, msg)
// via ICP canister call or HTTP gateway
{
  "identifier": "your-phone-number",
  "direction": "in",     // "in" = received, "out" = sent
  "phoneNumber": "+1234567890",
  "contactName": "John Doe",
  "body": "Message text here",
  "timestamp": 1711234567000000000  // nanoseconds
}`;

const CALL_PAYLOAD = `// POST to: pushCall(identifier, call)
{
  "identifier": "your-phone-number",
  "direction": "in",     // "in" = received, "out" = dialed
  "phoneNumber": "+1234567890",
  "contactName": "John Doe",
  "durationSeconds": 120,  // 0 = missed
  "timestamp": 1711234567000000000  // nanoseconds
}`;

const TASKER_STEPS = `Profile: SMS Received
Event: Received Text (Any sender)

Task: Push to PhoneDesk
1. Variable Set: %PUSH_URL = https://[your-canister].ic0.app
2. Variable Set: %PUSH_BODY =
   {
     "identifier": "%SIMNUM",
     "direction": "in",
     "phoneNumber": "%SMSRF",
     "contactName": "%SMSRN",
     "body": "%SMSRB",
     "timestamp": %TIMES000000000
   }
3. HTTP Request [POST]
   URL: %PUSH_URL/api/v2/canister/[ID]/call
   Headers: Content-Type: application/json
   Body: %PUSH_BODY
   
Enable: SMS Access, Background Activity
Disable battery optimization for Tasker`;

const MACRODROID_STEPS = `Trigger: SMS Received (from any number)

Actions:
1. Set Variable: url = https://[your-canister].ic0.app
2. HTTP Request:
   Method: POST
   URL: {url}/api/push-sms
   Content-Type: application/json
   Body: {
     "identifier": "[your-number]",
     "direction": "in",
     "phoneNumber": "{sender_number}",
     "contactName": "{sender_name}",
     "body": "{message_body}",
     "timestamp": {unix_ms}000000
   }

Permissions required:
- SMS Read
- Network Access
- Run in Background`;

const ADB_SCRIPT = `#!/bin/bash
# Push SMS via ADB shell + curl

CANISTER_URL="https://[your-canister].ic0.app"
IDENTIFIER="+1234567890"

# Example: push an incoming SMS
curl -X POST "$CANISTER_URL/push-sms" \\
  -H "Content-Type: application/json" \\
  -d '{
    "identifier": "'$IDENTIFIER'",
    "direction": "in",
    "phoneNumber": "+0987654321",
    "contactName": "Test Sender",
    "body": "Test message from ADB bridge",
    "timestamp": '$(date +%s%9N)'
  }'

# Example: push an outgoing call
curl -X POST "$CANISTER_URL/push-call" \\
  -H "Content-Type: application/json" \\
  -d '{
    "identifier": "'$IDENTIFIER'",
    "direction": "out",
    "phoneNumber": "+0987654321",
    "contactName": "Test Contact",
    "durationSeconds": 120,
    "timestamp": '$(date +%s%9N)'
  }'

echo "Done. Check PhoneDesk dashboard for updates."`;

export default function ApiDocsPage({ identifier }: ApiDocsPageProps) {
  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-foreground">
          API Docs &amp; Phone Bridge
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Connect Tasker, MacroDroid, or ADB to push real data from your phone
        </p>
      </div>

      {/* Overview */}
      <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 mb-6">
        <div className="flex items-start gap-3">
          <BookOpen className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">
              How it works
            </p>
            <p className="text-sm text-muted-foreground">
              Your phone runs an automation app (Tasker, MacroDroid) that
              detects incoming/outgoing SMS and calls, then POSTs the data to
              this app's backend canister. PhoneDesk polls every 3 seconds and
              displays new entries in real time.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Currently monitoring:{" "}
              <span className="font-mono text-foreground">{identifier}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {/* Payload formats */}
        <section>
          <h2 className="text-base font-semibold text-foreground mb-3">
            📨 Payload Formats
          </h2>
          <div className="space-y-4">
            <CodeBlock code={SMS_PAYLOAD} label="SMS Payload" />
            <CodeBlock code={CALL_PAYLOAD} label="Call Payload" />
          </div>
        </section>

        {/* Tasker */}
        <section>
          <h2 className="text-base font-semibold text-foreground mb-1">
            📱 Tasker Setup
          </h2>
          <p className="text-sm text-muted-foreground mb-3">
            Android automation — triggers on SMS/call events and POSTs to
            backend.
          </p>
          <CodeBlock code={TASKER_STEPS} label="Tasker Profile" />
        </section>

        {/* MacroDroid */}
        <section>
          <h2 className="text-base font-semibold text-foreground mb-1">
            ⚙️ MacroDroid Setup
          </h2>
          <p className="text-sm text-muted-foreground mb-3">
            Alternative Android automation with a visual interface.
          </p>
          <CodeBlock code={MACRODROID_STEPS} label="MacroDroid Macro" />
        </section>

        {/* ADB */}
        <section>
          <h2 className="text-base font-semibold text-foreground mb-1">
            💻 ADB / Shell Script
          </h2>
          <p className="text-sm text-muted-foreground mb-3">
            For advanced users — run from a PC connected via USB or over network
            ADB.
          </p>
          <CodeBlock code={ADB_SCRIPT} label="Shell Script" />
        </section>

        {/* Tips */}
        <section className="rounded-xl border border-border bg-card p-4">
          <h2 className="text-sm font-semibold text-foreground mb-2">
            💡 Tips
          </h2>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>
              • Disable battery optimization for Tasker/MacroDroid to prevent
              missed events
            </li>
            <li>
              • Enable "Run in foreground" mode for persistent background
              operation
            </li>
            <li>
              • Add retry logic (3 retries, 5s delay) for unreliable connections
            </li>
            <li>
              • Test with the ADB script first to verify your canister is
              accepting data
            </li>
            <li>
              • Timestamps must be in nanoseconds (multiply Unix ms × 1,000,000)
            </li>
          </ul>
        </section>
      </div>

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
