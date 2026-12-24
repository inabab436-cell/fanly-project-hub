import { useEffect, useRef, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUp, Ban, ChevronRight, Flag, Heart } from "lucide-react";
import { toast } from "sonner";
import { Monogram } from "@/components/Monogram";
import { Screen, iconButton, primaryButton } from "@/components/Screen";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { getArtist } from "@/lib/artists";
import { blockChat, reportChat, sendMessage, useFanly } from "@/lib/fanly-store";
import { artistName, fanAlias, useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chat/$chatId")({
  head: () => ({
    meta: [
      { title: "دردشة — Fanly" },
      { name: "description", content: "دردشة مع معجب يحبّ فنانتك نفسها." },
      { property: "og:title", content: "دردشة — Fanly" },
      { property: "og:description", content: "دردشة مع معجب يحبّ فنانتك نفسها." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ChatScreen,
});

function ChatScreen() {
  const { chatId } = Route.useParams();
  const { ready, chats, typing } = useFanly();
  const { lang, t } = useT();
  const navigate = useNavigate();
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const chat = chats.find((c) => c.id === chatId && !c.blocked);
  const artist = getArtist(chat?.artistId);
  const isTyping = typing.includes(chatId);
  const count = chat?.messages.length ?? 0;

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [count, isTyping]);

  if (!ready) return <Screen>{null}</Screen>;

  if (!chat || !artist) {
    return (
      <Screen className="items-center justify-center gap-6 px-7 text-center">
        <p className="font-display text-lg font-bold">{t.chatMissing}</p>
        <Link to="/chats" className={primaryButton}>
          {t.chats}
        </Link>
      </Screen>
    );
  }

  const alias = fanAlias(chat.alias, t);
  const name = artistName(artist, lang);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(chatId, draft);
    setDraft("");
  }

  return (
    <Screen className="relative h-dvh overflow-hidden">
      {/* Soft colour behind the conversation. */}
      <span aria-hidden="true" className="pointer-events-none absolute -end-24 top-28 size-64 rounded-full bg-rose/15 blur-3xl" />
      <span aria-hidden="true" className="pointer-events-none absolute -start-24 bottom-32 size-64 rounded-full bg-primary/15 blur-3xl" />

      <header className="relative z-10 flex items-center gap-1.5 border-b border-border/60 bg-background/70 px-3 pb-3 pt-safe backdrop-blur-md">
        <Link to="/chats" aria-label={t.backToChats} className={iconButton}>
          <ChevronRight className="size-6 ltr:rotate-180" strokeWidth={1.75} />
        </Link>
        <span className="ring-brand shrink-0 rounded-full">
          <Monogram artist={artist} className="size-10 border-2 border-background text-base" />
        </span>
        <div className="min-w-0 flex-1 ps-1.5">
          <p className="truncate text-[0.9375rem] font-bold leading-tight">{alias}</p>
          <p className="flex items-center gap-1 truncate text-xs text-rose">
            <Heart aria-hidden="true" className="size-3 shrink-0 fill-current" strokeWidth={0} />
            {t.fanOf(name)}
          </p>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button type="button" aria-label={t.report} className={iconButton}>
              <Flag className="size-[1.125rem]" strokeWidth={1.75} />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent className="max-w-[22rem] rounded-3xl border-border bg-card">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-display text-base font-bold">
                {t.reportTitle(alias)}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {chat.reported ? t.reportedBefore : t.reportBody}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="h-11 rounded-full border-border bg-transparent">{t.cancel}</AlertDialogCancel>
              <AlertDialogAction
                className="h-11 rounded-full"
                disabled={chat.reported}
                onClick={() => {
                  reportChat(chatId);
                  toast(t.reportDone);
                }}
              >
                {t.report}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button type="button" aria-label={t.block} className={iconButton}>
              <Ban className="size-[1.125rem]" strokeWidth={1.75} />
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent className="max-w-[22rem] rounded-3xl border-border bg-card">
            <AlertDialogHeader>
              <AlertDialogTitle className="font-display text-base font-bold">
                {t.blockTitle(alias)}
              </AlertDialogTitle>
              <AlertDialogDescription>
                {t.blockBody}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="h-11 rounded-full border-border bg-transparent">{t.cancel}</AlertDialogCancel>
              <AlertDialogAction
                className="h-11 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => {
                  blockChat(chatId);
                  toast(t.blockDone);
                  void navigate({ to: "/chats", replace: true });
                }}
              >
                {t.block}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </header>

      <main className="relative flex-1 overflow-y-auto overscroll-contain px-4 py-5">
        <div className="mb-7 flex flex-col items-center gap-3">
          <span className="relative">
            <span aria-hidden="true" className="absolute inset-0 rounded-full bg-brand opacity-40 blur-xl" />
            <span className="ring-brand relative block rounded-full">
              <Monogram artist={artist} className="size-20 border-[3px] border-background text-3xl" />
            </span>
            <span aria-hidden="true" className="animate-float absolute -end-2 -top-1 flex size-8 items-center justify-center rounded-xl rounded-ee-sm bg-rose text-primary-foreground shadow-soft">
              <Heart className="size-4 fill-current" strokeWidth={0} />
            </span>
          </span>
          <span className="inline-flex items-center rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-[0.8125rem] font-medium text-gold">
            {t.bothLove(name)}
          </span>
        </div>

        <ol className="flex flex-col gap-2.5">
          {chat.messages.map((m) => (
            <li key={m.id} className={cn("flex animate-pop items-end gap-2", m.from === "me" ? "rtl:justify-start ltr:justify-end" : "rtl:justify-end ltr:justify-start")}>
              <p
                className={cn(
                  "max-w-[78%] whitespace-pre-wrap break-words rounded-[1.375rem] px-4 py-2.5 text-[0.9375rem] leading-relaxed",
                  m.from === "me"
                    ? "rounded-br-md bg-brand font-medium text-primary-foreground shadow-glow"
                    : "rounded-bl-md border border-halo/25 bg-tint/70 text-foreground",
                )}
              >
                {m.text}
              </p>
            </li>
          ))}
          {isTyping ? (
            <li className="flex animate-pop rtl:justify-end ltr:justify-start" aria-label={t.typing}>
              <span className="flex items-center gap-1.5 rounded-[1.375rem] rounded-bl-md border border-halo/25 bg-tint/70 px-4 py-3.5">
                <span className="animate-dot size-2 rounded-full bg-primary" />
                <span className="animate-dot size-2 rounded-full bg-rose [animation-delay:0.2s]" />
                <span className="animate-dot size-2 rounded-full bg-gold [animation-delay:0.4s]" />
              </span>
            </li>
          ) : null}
        </ol>
        <div ref={endRef} />
      </main>

      <form onSubmit={submit} className="relative z-10 flex items-center gap-2 border-t border-border/60 bg-background/80 px-3 pt-3 pb-safe backdrop-blur-md">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-label={t.yourMessage}
          placeholder={t.writeMessage}
          autoComplete="off"
          enterKeyHint="send"
          className="h-12 min-w-0 flex-1 rounded-2xl border border-border bg-card px-5 text-base outline-hidden transition placeholder:text-muted-foreground focus-visible:border-rose/60"
        />
        <button
          type="submit"
          aria-label={t.send}
          disabled={!draft.trim()}
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-[0.9rem] bg-brand text-primary-foreground shadow-glow transition active:scale-95 disabled:opacity-40 disabled:shadow-none"
        >
          <ArrowUp className="size-5" strokeWidth={2.5} />
        </button>
      </form>
    </Screen>
  );
}
