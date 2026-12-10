"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button, Modal } from "@/components/ui";
import { ChevronRight, MessageSquare } from "lucide-react";
import { useAppStore } from "@/lib/store";

const HELP_TOPICS = [
  { q: "How do I apply for a vehicle?", a: "Browse available vehicles, match your council badge, select your start date and term, and submit your rental request." },
  { q: "What documents are needed for verification?", a: "Valid UK driving licence, manual DVLA check code, private-hire badge/licence, and recent proof of address." },
  { q: "How are payments & dunning handled?", a: "Weekly rental charges and security deposits are processed via Stripe. If a charge fails, a 3-step grace & retry window runs automatically." },
  { q: "What happens at vehicle return?", a: "Operations or the owner records a 6-angle return inspection compared side-by-side against handover photos before settling your deposit." },
];

const INITIAL_MESSAGES = [
  { sender: "Ops Team", time: "Yesterday • 4:10 PM", text: "Hi Jane, your 2022 Toyota Prius Hybrid handover inspection is finalised. Let us know if you need anything!" },
  { sender: "You", time: "Today • 9:05 AM", text: "Thanks! Can I confirm when the next tyre rotation is due?" },
];

export default function DriverSupport() {
  const { notify } = useAppStore();
  const [submitting, setSubmitting] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [reply, setReply] = useState("");
  const [selectedTopic, setSelectedTopic] = useState<(typeof HELP_TOPICS)[number] | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setMessages((prev) => [...prev, { sender: "You", time: "Just now", text: `${subject}: ${message}` }]);
      setSubject("");
      setMessage("");
      notify("Support message added to your rental thread");
    }, 450);
  };

  const handleQuickReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setMessages((prev) => [...prev, { sender: "You", time: "Just now", text: reply.trim() }]);
    setReply("");
    notify("Reply sent to Operations");
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <h2 className="text-display-lg font-semibold tracking-tight text-ink">Support</h2>

      {/* Rental-Linked Support Thread */}
      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-body font-semibold text-ink flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-amber" /> Active Rental Thread
            </h3>
            <p className="text-caption text-body-muted">Linked to: 2022 Toyota Prius Hybrid (SG22 KLM)</p>
          </div>
          <span className="px-2.5 py-1 rounded-pill bg-amber text-white text-xs font-semibold">Live</span>
        </div>

        <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
          {messages.map((m, i) => (
            <div key={i} className={`p-3.5 rounded-xl border ${m.sender === "You" ? "bg-bone border-hairline ml-6" : "bg-surface-pearl border-hairline-strong mr-6"}`}>
              <div className="flex items-center justify-between text-[11px] text-body-muted mb-1">
                <strong className="text-ink">{m.sender}</strong>
                <span>{m.time}</span>
              </div>
              <p className="text-caption text-ink">{m.text}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleQuickReply} className="flex gap-2">
          <input
            value={reply}
            onChange={(e) => setReply(e.target.value)}
            placeholder="Reply to Operations regarding your active rental…"
            className="flex-1 h-11 rounded-lg border border-hairline-strong bg-bone text-ink px-4 text-caption focus:outline-none focus:ring-2 focus:ring-amber"
          />
          <Button type="submit" size="sm">Send</Button>
        </form>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Open a new enquiry</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Subject</label>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              placeholder="How can we help?"
              className="h-12 w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </div>
          <div>
            <label className="text-body font-semibold text-ink block mb-2">Message</label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Describe your question or issue…"
              className="w-full rounded-lg border border-hairline-strong bg-bone text-ink px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber"
            />
          </div>
          <Button type="submit" loading={submitting} className="w-full">
            Submit enquiry
          </Button>
        </form>
      </div>

      <div className="rounded-2xl border border-hairline bg-surface-pearl p-6">
        <h3 className="text-body font-semibold text-ink mb-4">Help centre</h3>
        <div className="space-y-3">
          {HELP_TOPICS.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedTopic(t)}
              className="w-full flex items-center justify-between p-3.5 rounded-xl border border-hairline bg-bone hover:border-amber transition-colors cursor-pointer text-left"
            >
              <span className="text-body text-ink">{t.q}</span>
              <ChevronRight className="w-4 h-4 text-body-muted shrink-0" />
            </button>
          ))}
        </div>
      </div>

      <Modal open={!!selectedTopic} onClose={() => setSelectedTopic(null)} title="Help Topic">
        {selectedTopic && (
          <div className="space-y-4">
            <h4 className="text-body font-semibold text-ink">{selectedTopic.q}</h4>
            <p className="text-caption text-body-muted leading-relaxed">{selectedTopic.a}</p>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => setSelectedTopic(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
