import { createFileRoute, Link } from "@tanstack/react-router";
import { Monogram } from "@/components/Monogram";
import { LangToggle, Screen, Wordmark, primaryButton } from "@/components/Screen";
import { getArtist } from "@/lib/artists";
import { useFanly } from "@/lib/fanly-store";
import { useT } from "@/lib/i18n";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fanly — دردشة المعجبين" },
      { name: "description", content: "اختر فنانتك ودردش مع معجب يحبّها مثلك." },
      { property: "og:title", content: "Fanly — دردشة المعجبين" },
      { property: "og:description", content: "اختر فنانتك ودردش مع معجب يحبّها مثلك." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** The portraits the home screen leads with. */
const HERO_IDS = ["nancy", "elissa", "sherine"] as const;

function Index() {
  const { chats } = useFanly();
  const { t } = useT();
  const hasChats = chats.some((c) => !c.blocked);
  const [side1, center, side2] = HERO_IDS.map((id) => getArtist(id));

  return (
    <Screen className="px-7 pt-safe pb-safe">
      <header className="flex items-center justify-between">
        <Wordmark />
        <div className="flex items-center gap-4">
          {hasChats ? (
            <Link to="/chats" className="py-2 text-sm text-muted-foreground">
              {t.chats}
            </Link>
          ) : null}
          <LangToggle />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center text-center">
        {/* One artist in the middle, a fan on each side. */}
        <div role="img" aria-label={t.matchLabel} className="relative flex size-64 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-border/60" />
          <span className="absolute inset-9 rounded-full border border-border" />
          {side1 ? (
            <Monogram artist={side1} className="-me-6 size-20 text-2xl opacity-70" />
          ) : null}
          {center ? (
            <Monogram
              artist={center}
              priority
              className="z-10 size-32 text-5xl shadow-soft ring-[6px] ring-background"
            />
          ) : null}
          {side2 ? (
            <Monogram artist={side2} className="-ms-6 size-20 text-2xl opacity-70" />
          ) : null}
        </div>

        <p className="mt-10 rounded-full bg-card px-3.5 py-1.5 text-xs text-muted-foreground">
          {t.homeEyebrow}
        </p>
        <h1 className="mt-5 max-w-[17rem] font-display text-[1.3125rem] font-bold leading-[1.7]">
          {t.homeTagline}
        </h1>
      </main>

      <div className="pb-4">
        <Link to="/pick" className={primaryButton}>
          {t.start}
        </Link>
      </div>
    </Screen>
  );
}
