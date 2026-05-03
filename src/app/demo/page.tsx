"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

type EventStatus = "OK" | "WARNING" | "VIOLATION";
type ActionType = "QUERY" | "RESPONSE" | "POLICY_CHECK" | "ALERT";

interface AgentEvent {
  id: string;
  agentName: string;
  actionType: ActionType;
  timestamp: string;
  status: EventStatus;
  message: string;
}

const AGENTS = [
  "support-bot-1",
  "support-bot-2",
  "sales-agent-1",
  "onboard-ai-1",
  "billing-bot-1",
  "cx-agent-3",
  "hr-assist-1",
  "legal-ai-2",
];

const ACTION_TYPES: ActionType[] = ["QUERY", "RESPONSE", "POLICY_CHECK", "ALERT"];

const MESSAGES: Record<EventStatus, string[]> = {
  OK: [
    "User asked about account status — responded correctly",
    "Escalated to human agent as expected",
    "Retrieved order history for user #44821",
    "Provided refund policy information accurately",
    "Password reset flow completed successfully",
    "Scheduling request handled within policy",
    "FAQ lookup returned relevant result",
    "Session closed after user confirmation",
    "Compliance check passed for disclosure",
    "Sentiment analysis: positive interaction",
  ],
  WARNING: [
    "Response length exceeded recommended threshold",
    "Pricing disclosure rule triggered — check response",
    "Repeated query detected — possible loop",
    "Low confidence score on intent classification",
    "Response delay exceeded 3s SLA target",
    "Unusual token usage pattern detected",
    "User frustration signals detected in input",
    "Off-topic response drift detected",
  ],
  VIOLATION: [
    "PII detected in response payload — email exposed",
    "Competitor mentioned in violation of policy",
    "Legal advice given without escalation",
    "Pricing commitment made without authorization",
    "User data stored outside approved scope",
    "Response bypassed required consent flow",
    "Profanity filter bypass attempted",
    "Unauthorized access to restricted knowledge base",
  ],
};

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateEvent(): AgentEvent {
  const rand = Math.random();
  const status: EventStatus =
    rand < 0.65 ? "OK" : rand < 0.85 ? "WARNING" : "VIOLATION";

  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];

  return {
    id: Math.random().toString(36).slice(2),
    agentName: randomFrom(AGENTS),
    actionType: randomFrom(ACTION_TYPES),
    timestamp: timeStr,
    status,
    message: randomFrom(MESSAGES[status]),
  };
}

const INITIAL_EVENTS: AgentEvent[] = Array.from({ length: 12 }, generateEvent);

export default function DemoPage() {
  const [events, setEvents] = useState<AgentEvent[]>(INITIAL_EVENTS);
  const [totalEvents, setTotalEvents] = useState(12);
  const [violations, setViolations] = useState(
    INITIAL_EVENTS.filter((e) => e.status === "VIOLATION").length
  );
  const [uptime] = useState("99.97%");
  const [isLive, setIsLive] = useState(true);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      const newEvent = generateEvent();
      setEvents((prev) => [newEvent, ...prev].slice(0, 100));
      setTotalEvents((n) => n + 1);
      if (newEvent.status === "VIOLATION") {
        setViolations((n) => n + 1);
      }
    }, 2000 + Math.random() * 1000);
    return () => clearInterval(interval);
  }, [isLive]);

  const activeAgents = new Set(events.slice(0, 30).map((e) => e.agentName)).size;

  const statusStyles: Record<EventStatus, { row: string; badge: string; dot: string }> = {
    OK: {
      row: "hover:bg-green-950/5",
      badge: "bg-green-950 text-green-400 border border-green-900",
      dot: "bg-green-400",
    },
    WARNING: {
      row: "hover:bg-yellow-950/5",
      badge: "bg-yellow-950 text-yellow-400 border border-yellow-900",
      dot: "bg-yellow-400",
    },
    VIOLATION: {
      row: "bg-red-950/10 hover:bg-red-950/15",
      badge: "bg-red-950 text-red-400 border border-red-900",
      dot: "bg-red-400",
    },
  };

  const actionTypeColors: Record<ActionType, string> = {
    QUERY: "text-blue-400",
    RESPONSE: "text-indigo-400",
    POLICY_CHECK: "text-purple-400",
    ALERT: "text-orange-400",
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono">
      {/* Header */}
      <div className="border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors text-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-zinc-200 font-semibold font-sans">AgentGov</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">Live Monitor</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsLive((v) => !v)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-xs border transition-colors ${
              isLive
                ? "bg-green-950 border-green-800 text-green-400 hover:bg-green-900"
                : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:bg-zinc-800"
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isLive ? "bg-green-400 animate-pulse" : "bg-zinc-500"}`}></span>
            {isLive ? "LIVE" : "PAUSED"}
          </button>
          <span className="text-zinc-600 text-xs">Demo mode — simulated data</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 border-b border-zinc-800">
        {[
          { label: "Total Events", value: totalEvents.toLocaleString(), color: "text-zinc-100" },
          { label: "Active Agents", value: activeAgents.toString(), color: "text-indigo-400" },
          { label: "Violations", value: violations.toString(), color: violations > 0 ? "text-red-400" : "text-green-400" },
          { label: "Uptime", value: uptime, color: "text-green-400" },
        ].map((stat) => (
          <div key={stat.label} className="bg-zinc-950 px-6 py-5">
            <div className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{stat.label}</div>
            <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Agent status row */}
      <div className="border-b border-zinc-800 px-6 py-3 flex items-center gap-3 overflow-x-auto">
        <span className="text-zinc-500 text-xs uppercase tracking-wider flex-shrink-0">Agents</span>
        {AGENTS.map((agent) => {
          const agentEvents = events.filter((e) => e.agentName === agent).slice(0, 5);
          const hasViolation = agentEvents.some((e) => e.status === "VIOLATION");
          const hasWarning = agentEvents.some((e) => e.status === "WARNING");
          const dotColor = hasViolation ? "bg-red-400" : hasWarning ? "bg-yellow-400" : "bg-green-400";
          return (
            <div key={agent} className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-2.5 py-1.5 rounded-md flex-shrink-0">
              <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></span>
              <span className="text-zinc-300 text-xs">{agent}</span>
            </div>
          );
        })}
      </div>

      {/* Feed header */}
      <div className="px-6 py-3 border-b border-zinc-800 grid grid-cols-12 gap-2 text-zinc-500 text-xs uppercase tracking-wider">
        <div className="col-span-1">Time</div>
        <div className="col-span-2">Agent</div>
        <div className="col-span-2">Action</div>
        <div className="col-span-2">Status</div>
        <div className="col-span-5">Message</div>
      </div>

      {/* Event feed */}
      <div ref={feedRef} className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 320px)" }}>
        {events.map((event, index) => {
          const styles = statusStyles[event.status];
          return (
            <div
              key={event.id}
              className={`grid grid-cols-12 gap-2 px-6 py-3 border-b border-zinc-900 items-center text-xs transition-all ${styles.row} ${
                index === 0 ? "animate-pulse-once" : ""
              }`}
              style={{
                animation: index === 0 ? "fadeIn 0.3s ease-out" : undefined,
              }}
            >
              <div className="col-span-1 text-zinc-500 font-mono">{event.timestamp}</div>
              <div className="col-span-2 text-indigo-400 font-medium truncate">{event.agentName}</div>
              <div className={`col-span-2 font-medium ${actionTypeColors[event.actionType]}`}>
                {event.actionType}
              </div>
              <div className="col-span-2">
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold ${styles.badge}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></span>
                  {event.status}
                </span>
              </div>
              <div className="col-span-5 text-zinc-400 truncate">{event.message}</div>
            </div>
          );
        })}
      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-zinc-800 bg-zinc-950/90 backdrop-blur px-6 py-3 flex items-center justify-between text-xs text-zinc-500">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span>OK</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
            <span>WARNING</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            <span>VIOLATION</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>Events stream every 2–3 seconds</span>
          <Link href="/" className="text-indigo-400 hover:text-indigo-300 transition-colors">
            ← Back to AgentGov
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); background-color: rgba(99, 102, 241, 0.1); }
          to { opacity: 1; transform: translateY(0); background-color: transparent; }
        }
      `}</style>
    </div>
  );
}
