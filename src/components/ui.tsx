"use client";

import { forwardRef, useEffect } from "react";
import Link from "next/link";
import { AlertCircle, X } from "lucide-react";
import { useLenis } from "@/components/providers";
import { cn } from "@/lib/utils";

type ButtonProps = {
  variant?: "primary" | "ghost" | "secondary" | "destructive";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  magnetic?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disabled, loading, magnetic: _magnetic, children, ...props }, ref) => {
    const base =
      "relative inline-flex items-center justify-center font-semibold rounded-pill transition-all duration-150 active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer whitespace-nowrap";
    const variants = {
      primary: "bg-amber text-white hover:bg-primary-focus shadow-xs",
      ghost: "border border-hairline-strong bg-surface-pearl/70 text-ink hover:bg-canvas-parchment",
      secondary: "bg-ink text-bone hover:bg-ink-muted-80",
      destructive: "bg-crimson text-white hover:bg-crimson/90",
    };
    const sizes = {
      sm: "min-h-[36px] px-3.5 py-1.5 text-button-utility",
      md: "min-h-[44px] px-5 py-2.5 text-button-utility",
      lg: "min-h-[48px] px-7 py-3 text-body font-semibold",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {loading && (
          <span className="mr-2 inline-flex items-center justify-center">
            <span className="w-4 h-4 border-2 border-current/30 border-t-current rounded-full animate-spin" />
          </span>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };

export function MagneticButton({ children, className, ...props }: ButtonProps & { children: React.ReactNode }) {
  return (
    <Button variant="primary" magnetic className={className} {...props}>
      {children}
    </Button>
  );
}

export function Input({
  className,
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  ...props
}: {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-caption font-semibold text-ink">{label}</label>}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-body-muted pointer-events-none">
            {leftIcon}
          </div>
        )}
        {rightIcon && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-body-muted">
            {rightIcon}
          </div>
        )}
        <input
          className={cn(
            "flex h-12 w-full rounded-lg border border-hairline-strong bg-surface-pearl text-ink placeholder:text-body-muted/70 px-4 text-body focus:outline-none focus:ring-2 focus:ring-amber focus:border-amber transition-colors disabled:opacity-50",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            error && "border-crimson focus:ring-crimson",
            className
          )}
          {...props}
        />
      </div>
      {error && <span className="text-caption text-crimson font-medium">{error}</span>}
      {helperText && !error && <span className="text-caption text-body-muted">{helperText}</span>}
    </div>
  );
}

export function Textarea({
  className,
  label,
  error,
  helperText,
  ...props
}: {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-caption font-semibold text-ink">{label}</label>}
      <textarea
        className={cn(
          "flex min-h-[110px] w-full rounded-lg border border-hairline-strong bg-surface-pearl text-ink placeholder:text-body-muted/70 px-4 py-3 text-body focus:outline-none focus:ring-2 focus:ring-amber focus:border-amber transition-colors disabled:opacity-50",
          error && "border-crimson focus:ring-crimson",
          className
        )}
        {...props}
      />
      {error && <span className="text-caption text-crimson font-medium">{error}</span>}
      {helperText && !error && <span className="text-caption text-body-muted">{helperText}</span>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-canvas-parchment", className)} />;
}

export function SkeletonText({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} className={cn("h-4", i === rows - 1 ? "w-2/3" : "w-full")} />
      ))}
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border border-hairline bg-surface-pearl p-5 animate-pulse", className)}>
      <Skeleton className="h-36 w-full mb-4 rounded-lg" />
      <Skeleton className="h-5 w-3/4 mb-2.5" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

export function EmptyState({
  title,
  description,
  ctaLabel,
  ctaHref,
  onCtaClick,
  icon,
  className,
}: {
  title: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-16 px-6 rounded-xl border border-hairline bg-surface-pearl",
        className
      )}
    >
      {icon && (
        <div className="w-14 h-14 rounded-full bg-canvas-parchment text-body-muted flex items-center justify-center mb-4">
          {icon}
        </div>
      )}
      <h3 className="text-display-md font-semibold text-ink">{title}</h3>
      {description && <p className="mt-2 text-body text-body-muted max-w-sm">{description}</p>}
      {ctaLabel && ctaHref && (
        <LinkButton href={ctaHref} className="mt-6">
          {ctaLabel}
        </LinkButton>
      )}
      {ctaLabel && !ctaHref && onCtaClick && (
        <Button onClick={onCtaClick} className="mt-6">
          {ctaLabel}
        </Button>
      )}
    </div>
  );
}

function LinkButton({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-pill bg-amber text-white hover:bg-primary-focus font-semibold text-button-utility transition-all active:scale-95",
        className
      )}
    >
      {children}
    </Link>
  );
}

export function ErrorState({
  title,
  description,
  onRetry,
  retryLabel = "Try again",
  className,
}: {
  title: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-16 px-6 rounded-xl border border-crimson/30 bg-surface-pearl",
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-crimson/10 flex items-center justify-center mb-4 text-crimson">
        <AlertCircle className="w-7 h-7" />
      </div>
      <h3 className="text-display-md font-semibold text-ink">{title}</h3>
      {description && <p className="mt-2 text-body text-body-muted max-w-sm">{description}</p>}
      {onRetry && (
        <Button variant="ghost" onClick={onRetry} className="mt-6">
          {retryLabel}
        </Button>
      )}
    </div>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
    return () => lenis.start();
  }, [open, lenis]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="fixed inset-0 bg-ink/50 backdrop-blur-xs" onClick={onClose} />
      <div
        className={cn(
          "relative z-10 w-full max-w-lg bg-surface-pearl rounded-xl border border-hairline shadow-lg max-h-[90vh] flex flex-col",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
            <h3 className="text-lead font-semibold text-ink">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-body-muted hover:text-ink hover:bg-canvas-parchment transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

export function ConfirmDialog({
  open,
  onConfirm,
  onCancel,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "primary",
}: {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "primary" | "destructive";
}) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
    return () => lenis.start();
  }, [open, lenis]);

  if (!open) return null;
  return (
    <Modal open={open} onClose={onCancel} title={title}>
      {description && <p className="text-body text-body-muted mb-6">{description}</p>}
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button variant={variant === "destructive" ? "destructive" : "primary"} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
