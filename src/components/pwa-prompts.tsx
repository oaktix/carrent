"use client";

import { useEffect, useState } from "react";
import { Download, Bell, X, Share } from "lucide-react";
import { Button } from "@/components/ui";
import { useAppStore } from "@/lib/store";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaAndPushPrompts() {
  const { notify } = useAppStore();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstall, setShowInstall] = useState(false);
  const [isIos, setIsIos] = useState(false);
  const [showPush, setShowPush] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Register Service Worker for PWA installability & Web Push
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    // 2. Detect if already running inside installed PWA
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

    const ua = window.navigator.userAgent.toLowerCase();
    const iosDevice = /iphone|ipad|ipod/.test(ua);
    setIsIos(iosDevice);

    const pwaDismissed = localStorage.getItem("carrent_pwa_dismissed") === "1";

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!isStandalone && !pwaDismissed) {
        setShowInstall(true);
      }
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);

    // On iOS or browsers where beforeinstallprompt doesn't fire, still offer install guidance if not in PWA
    let installTimer: ReturnType<typeof setTimeout> | undefined;
    if (!isStandalone && !pwaDismissed) {
      installTimer = setTimeout(() => {
        setShowInstall(true);
      }, 2200);
    }

    // 3. Push notification prompt if user hasn't subscribed yet
    let pushTimer: ReturnType<typeof setTimeout> | undefined;
    const pushSubscribed = localStorage.getItem("carrent_push_subscribed") === "1";
    const pushDismissed = localStorage.getItem("carrent_push_dismissed") === "1";
    if (
      "Notification" in window &&
      Notification.permission === "default" &&
      !pushSubscribed &&
      !pushDismissed
    ) {
      pushTimer = setTimeout(() => {
        setShowPush(true);
      }, isStandalone ? 1500 : 6000);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      if (installTimer) clearTimeout(installTimer);
      if (pushTimer) clearTimeout(pushTimer);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        notify("Carrent app installed");
        localStorage.setItem("carrent_pwa_dismissed", "1");
      }
      setDeferredPrompt(null);
      setShowInstall(false);
    } else {
      notify(
        isIos
          ? "Tap Share then 'Add to Home Screen' to install Carrent"
          : "Use your browser's Install App icon in the address bar",
        "info"
      );
      localStorage.setItem("carrent_pwa_dismissed", "1");
      setShowInstall(false);
    }
  };

  const dismissInstall = () => {
    localStorage.setItem("carrent_pwa_dismissed", "1");
    setShowInstall(false);
  };

  const handleEnablePush = async () => {
    if (!("Notification" in window)) {
      setShowPush(false);
      return;
    }

    const permission = await Notification.requestPermission();
    if (permission === "granted") {
      try {
        const reg = await navigator.serviceWorker?.ready;
        const vapidKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
        let subPayload: unknown = { demo: true, subscribedAt: new Date().toISOString() };

        if (reg && vapidKey) {
          const sub = await reg.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: vapidKey,
          });
          subPayload = sub.toJSON();
        }

        await fetch("/api/push/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(subPayload),
        });
      } catch {
        // Non-blocking fallback for local demo
      }
      localStorage.setItem("carrent_push_subscribed", "1");
      notify("Push notifications enabled for rental & payment alerts");
    } else {
      localStorage.setItem("carrent_push_dismissed", "1");
      notify("Push notifications dismissed — you can still use WhatsApp & Email", "info");
    }
    setShowPush(false);
  };

  const dismissPush = () => {
    localStorage.setItem("carrent_push_dismissed", "1");
    setShowPush(false);
  };

  // Show one popup at a time so they never stack awkwardly
  if (showInstall) {
    return (
      <div className="fixed bottom-20 lg:bottom-6 left-4 z-[65] max-w-sm w-[calc(100%-2rem)] rounded-2xl border border-white/15 bg-stone-blue text-white p-4 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber text-white flex items-center justify-center shrink-0">
              {isIos && !deferredPrompt ? <Share className="w-5 h-5" /> : <Download className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-body font-semibold text-white">Install Carrent App</h3>
              <p className="text-xs text-white/75 mt-0.5">
                {isIos && !deferredPrompt
                  ? "Tap Share → Add to Home Screen for instant access to rentals & inspections."
                  : "Add Carrent to your home screen for faster mobile access and alerts."}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissInstall}
            className="text-white/60 hover:text-white p-1 cursor-pointer"
            aria-label="Dismiss install prompt"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-3.5 flex items-center justify-end gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={dismissInstall}
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            Not now
          </Button>
          <Button type="button" size="sm" onClick={handleInstallClick}>
            Install App
          </Button>
        </div>
      </div>
    );
  }

  if (showPush) {
    return (
      <div className="fixed bottom-20 lg:bottom-6 left-4 z-[65] max-w-sm w-[calc(100%-2rem)] rounded-2xl border border-hairline bg-surface-pearl text-ink p-4 shadow-xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-egyptian text-white flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-body font-semibold text-ink">Enable Push Alerts</h3>
              <p className="text-xs text-body-muted mt-0.5">
                Get instant push alerts for application approvals, Stripe payments, and handover times alongside Rimbra
                WhatsApp &amp; email.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={dismissPush}
            className="text-body-muted hover:text-ink p-1 cursor-pointer"
            aria-label="Dismiss push prompt"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-3.5 flex items-center justify-end gap-2">
          <Button type="button" variant="ghost" size="sm" onClick={dismissPush}>
            Later
          </Button>
          <Button type="button" size="sm" onClick={handleEnablePush}>
            Allow Alerts
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
