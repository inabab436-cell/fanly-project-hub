import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { setLang, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

/** Phone-width page frame shared by every screen. */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mx-auto flex min-h-dvh w-full max-w-[430px] flex-col", className)}>
      {children}
    </div>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      dir="ltr"
      className={cn(
        "inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-foreground",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-primary" />
      Fanly
    </Link>
  );
}

/** Switches the whole app between Arabic and English. */
export function LangToggle({ className }: { className?: string }) {
  const { lang, t } = useT();
  const next = lang === "ar" ? "en" : "ar";
  return (
    <button
      type="button"
      lang={next}
      onClick={() => setLang(next)}
      className={cn(
        "inline-flex h-9 items-center rounded-full border px-3.5 text-xs text-muted-foreground transition active:bg-card",
        className,
      )}
    >
      {t.switchTo}
    </button>
  );
}

export const primaryButton =
  "inline-flex h-14 w-full items-center justify-center rounded-full bg-primary px-6 text-base font-medium text-primary-foreground shadow-soft transition active:scale-[0.98] disabled:bg-secondary disabled:text-muted-foreground disabled:shadow-none disabled:active:scale-100";

/** Secondary action: an outlined pill that stays in the background. */
export const quietButton =
  "inline-flex h-12 items-center justify-center rounded-full border bg-card px-7 text-sm font-medium text-foreground/90 transition active:scale-[0.98] disabled:opacity-50";

export const iconButton =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-foreground/75 transition active:bg-secondary";
