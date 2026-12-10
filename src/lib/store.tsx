"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RentalApplication {
  id: string;
  driverName: string;
  vehicleId: string;
  vehicleTitle: string;
  weeklyRate: string;
  startDate: string;
  term: string;
  docsStatus: string;
  status: "pending" | "approved" | "rejected";
}

export interface VerificationDoc {
  id: string;
  name: string;
  status: "approved" | "submitted" | "under-review" | "not-submitted";
  required: boolean;
  fileName?: string;
}

interface ToastItem {
  id: number;
  message: string;
  tone: "success" | "error" | "info";
}

interface AppStoreContextValue {
  applications: RentalApplication[];
  addApplication: (app: Omit<RentalApplication, "id" | "status">) => void;
  updateApplicationStatus: (id: string, status: RentalApplication["status"]) => void;
  docs: VerificationDoc[];
  submitDoc: (name: string, fileName?: string) => void;
  driverPass: {
    verified: boolean;
    badgeAuthority: string;
    dvlaCheckCode: string;
  };
  updateDriverPass: (badgeAuthority: string, dvlaCheckCode: string) => void;
  ownerRepairCap: number;
  setOwnerRepairCap: (cap: number) => void;
  autoPauseOnExpiry: boolean;
  setAutoPauseOnExpiry: (enabled: boolean) => void;
  notify: (message: string, tone?: ToastItem["tone"]) => void;
}

const INITIAL_APPLICATIONS: RentalApplication[] = [
  {
    id: "app-1",
    driverName: "Jane Smith",
    vehicleId: "v1",
    vehicleTitle: "2022 Toyota Prius Hybrid",
    weeklyRate: "£280",
    startDate: "2026-12-14",
    term: "4 weeks",
    docsStatus: "Verified Driver Pass",
    status: "pending",
  },
  {
    id: "app-2",
    driverName: "Marcus Reid",
    vehicleId: "v3",
    vehicleTitle: "2023 Tesla Model 3",
    weeklyRate: "£350",
    startDate: "2026-12-16",
    term: "12 weeks",
    docsStatus: "2/3 verified",
    status: "pending",
  },
  {
    id: "app-3",
    driverName: "Callum Fraser",
    vehicleId: "v4",
    vehicleTitle: "2021 Volkswagen Transporter",
    weeklyRate: "£310",
    startDate: "2026-12-18",
    term: "4 weeks",
    docsStatus: "3/3 verified",
    status: "pending",
  },
];

const INITIAL_DOCS: VerificationDoc[] = [
  { id: "d1", name: "Driving licence", status: "approved", required: true, fileName: "uk-licence-front.pdf" },
  { id: "d2", name: "Private-hire badge", status: "approved", required: true, fileName: "glasgow-phv-badge.pdf" },
  { id: "d3", name: "Proof of address", status: "submitted", required: true, fileName: "council-tax-bill.pdf" },
  { id: "d4", name: "Insurance evidence", status: "under-review", required: false, fileName: "policy-schedule.pdf" },
];

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [applications, setApplications] = useState<RentalApplication[]>(INITIAL_APPLICATIONS);
  const [docs, setDocs] = useState<VerificationDoc[]>(INITIAL_DOCS);
  const [driverPass, setDriverPass] = useState({
    verified: true,
    badgeAuthority: "Glasgow",
    dvlaCheckCode: "AB12 CD34",
  });
  const [ownerRepairCap, setOwnerRepairCap] = useState(150);
  const [autoPauseOnExpiry, setAutoPauseOnExpiry] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const notify = useCallback((message: string, tone: ToastItem["tone"] = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const addApplication = useCallback(
    (app: Omit<RentalApplication, "id" | "status">) => {
      setApplications((prev) => [
        { ...app, id: `app-${Date.now()}`, status: "pending" },
        ...prev,
      ]);
      notify(`Application submitted for ${app.vehicleTitle}`);
    },
    [notify]
  );

  const updateApplicationStatus = useCallback(
    (id: string, status: RentalApplication["status"]) => {
      setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
      notify(
        status === "approved" ? "Application approved" : "Application updated",
        status === "rejected" ? "info" : "success"
      );
    },
    [notify]
  );

  const submitDoc = useCallback(
    (name: string, fileName?: string) => {
      setDocs((prev) =>
        prev.map((d) =>
          d.name === name ? { ...d, status: "submitted", fileName: fileName || "uploaded-document.pdf" } : d
        )
      );
      notify(`${name} submitted for review`);
    },
    [notify]
  );

  const updateDriverPass = useCallback(
    (badgeAuthority: string, dvlaCheckCode: string) => {
      setDriverPass((prev) => ({ ...prev, badgeAuthority, dvlaCheckCode }));
      notify(`Driver Pass updated (${badgeAuthority} • DVLA code saved)`);
    },
    [notify]
  );

  return (
    <AppStoreContext.Provider
      value={{
        applications,
        addApplication,
        updateApplicationStatus,
        docs,
        submitDoc,
        driverPass,
        updateDriverPass,
        ownerRepairCap,
        setOwnerRepairCap,
        autoPauseOnExpiry,
        setAutoPauseOnExpiry,
        notify,
      }}
    >
      {children}

      {/* Global Toast Stack */}
      <div className="fixed bottom-20 lg:bottom-6 right-4 z-[70] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={cn(
              "pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border shadow-lg text-caption font-medium transition-all",
              t.tone === "error"
                ? "bg-crimson text-white border-crimson"
                : "bg-surface-tile-1 text-white border-white/15"
            )}
          >
            <div className="flex items-center gap-2.5">
              {t.tone === "error" ? (
                <AlertCircle className="w-4 h-4 shrink-0" />
              ) : t.tone === "info" ? (
                <Info className="w-4 h-4 text-amber shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-amber shrink-0" />
              )}
              <span>{t.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
              className="text-white/60 hover:text-white cursor-pointer"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </AppStoreContext.Provider>
  );
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error("useAppStore must be used inside AppStoreProvider");
  }
  return ctx;
}
