"use client";

import { useRef, useState } from "react";
import { useGsapReveal } from "@/lib/animations";
import { Button, Modal } from "@/components/ui";
import { Bell } from "lucide-react";
import { useAppStore } from "@/lib/store";

const INITIAL_NOTIFICATIONS = [
  { id: "n1", title: "Payment received", detail: "Your weekly rental payment of £280 for 2022 Toyota Prius Hybrid was processed via Stripe.", time: "2 hours ago", read: false },
  { id: "n2", title: "Application approved", detail: "Your rental application has been approved. Please review and sign your rental agreement.", time: "1 day ago", read: false },
  { id: "n3", title: "Handover reminder", detail: "Remember to complete the digital handover inspection before collecting the vehicle.", time: "3 days ago", read: true },
  { id: "n4", title: "Next payment due", detail: "Your next scheduled weekly rental charge of £280 is due in 3 days.", time: "1 week ago", read: true },
];

export default function DriverNotifications() {
  const { notify } = useAppStore();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [selected, setSelected] = useState<(typeof INITIAL_NOTIFICATIONS)[number] | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGsapReveal(contentRef, ":scope > *", []);

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    notify("All notifications marked as read", "success");
  };

  const openNotification = (item: (typeof INITIAL_NOTIFICATIONS)[number]) => {
    setNotifications((prev) => prev.map((n) => (n.id === item.id ? { ...n, read: true } : n)));
    setSelected({ ...item, read: true });
  };

  return (
    <div ref={contentRef} className="space-y-8 max-w-3xl">
      <div className="flex items-center justify-between">
        <h2 className="text-display-lg font-semibold tracking-tight text-ink">Notifications</h2>
        <Button variant="ghost" onClick={handleMarkAllRead}>Mark all as read</Button>
      </div>

      <div className="space-y-3">
        {notifications.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => openNotification(n)}
            className={`w-full text-left p-4 rounded-xl border cursor-pointer transition-colors ${
              n.read
                ? "border-hairline bg-surface-pearl"
                : "border-amber/40 bg-amber/10 hover:bg-amber/15"
            }`}
          >
            <div className="flex items-start gap-3">
              <Bell className="w-4 h-4 mt-1 text-amber shrink-0" />
              <div>
                <p className={`text-body font-semibold ${n.read ? "text-body-muted" : "text-ink"}`}>
                  {n.title}
                </p>
                <p className="text-xs text-body-muted mt-0.5">{n.time}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected ? selected.title : "Notification"}>
        {selected && (
          <div className="space-y-4">
            <p className="text-body text-ink">{selected.detail}</p>
            <p className="text-xs text-body-muted">{selected.time}</p>
            <div className="flex justify-end">
              <Button variant="ghost" onClick={() => setSelected(null)}>Close</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
