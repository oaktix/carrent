"use client";

import { useGsapReveal } from "@/lib/animations";
import { useRef, useState } from "react";
import { Button } from "@/components/ui";
import { Bell } from "lucide-react";
import { useAppStore } from "@/lib/store";

const NOTIFICATIONS = [
  { id: "n1", title: "Payment received", time: "2 hours ago", read: false },
  { id: "n2", title: "Application approved", time: "1 day ago", read: false },
  { id: "n3", title: "Handover reminder", time: "3 days ago", read: true },
  { id: "n4", title: "Next payment due", time: "1 week ago", read: true },
];

export default function DriverNotifications() {
  const { notify } = useAppStore();
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
    notify("All notifications marked as read", "success");
  };

  const handleMarkRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
    notify("Notification marked as read", "info");
  };

  return (
    <div ref={contentRef} className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Notifications</h2>
        <Button variant="ghost" onClick={handleMarkAllRead}>Mark all as read</Button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => handleMarkRead(n.id)}
            className={`p-4 rounded-xl border border-hairline cursor-pointer ${n.read ? "" : "bg-amber/5 border-amber/30 hover:bg-amber/10 transition-colors"}`}
          >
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
