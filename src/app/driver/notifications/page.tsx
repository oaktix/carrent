"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Bell, Clock } from "lucide-react";

const NOTIFICATIONS = [
  { title: "Payment received", time: "2 hours ago", read: false },
  { title: "Application approved", time: "1 day ago", read: false },
  { title: "Handover reminder", time: "3 days ago", read: true },
  { title: "Next payment due", time: "1 week ago", read: true },
];

export default function DriverNotifications() {
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  return (
          <div ref={contentRef} className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-display-lg font-semibold tracking-tight text-ink">Notifications</h2>
          <Button variant="ghost">Mark all as read</Button>
        </div>

        <div className="space-y-3">
          {NOTIFICATIONS.map((n) => (
            <div key={n.title} className={`p-4 rounded-xl border border-hairline ${n.read ? "" : "bg-amber/5 border-amber/30"}`}>
              <div className="flex items-start gap-3">
                <Bell className="w-4 h-4 mt-1 text-amber" />
                <div>
                  <p className={`text-body font-semibold ${n.read ? "text-body-muted" : "text-ink"}`}>
                    {n.title}
                  </p>
                  <p className="text-[11px] text-body-muted">{n.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
  );
}

