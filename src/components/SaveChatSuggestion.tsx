import { useState } from "react";
import { Bookmark, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useT } from "@/lib/i18n";
import { shouldSuggestSignIn } from "@/lib/sign-in-suggestion";

/** Presentation only until external Google auth and account saving are configured. */
export function SaveChatSuggestion({ chats }: { chats: readonly { blocked: boolean }[] }) {
  const { t } = useT();
  const [dismissed, setDismissed] = useState(false);
  if (!shouldSuggestSignIn(chats, dismissed)) return null;

  return (
    <section aria-label={t.saveChatSuggestion} className="relative overflow-hidden rounded-3xl border border-halo/30 bg-card p-4 shadow-soft">
      <span aria-hidden="true" className="pointer-events-none absolute -end-10 -top-12 size-36 rounded-full bg-rose/10 blur-2xl" />
      <div className="relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2.5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand text-primary-foreground">
          <Bookmark aria-hidden="true" className="size-4" strokeWidth={1.8} />
        </span>
        <div className="min-w-0">
          <h2 className="text-sm font-bold leading-6">{t.saveChatTitle}</h2>
          <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{t.saveChatBody}</p>
        </div>
        <button type="button" aria-label={t.dismissSuggestion} onClick={() => setDismissed(true)} className="flex size-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
          <X aria-hidden="true" className="size-4" />
        </button>
      </div>
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button type="button" variant="outline" className="google-sign-in relative mt-3 h-11 w-full gap-2.5 rounded-full px-3 text-sm font-medium leading-5 [&_svg]:size-[18px]">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
            </svg>
            {t.continueGoogle}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent dir={t.dir} className="w-[calc(100%-2rem)] max-w-[390px] rounded-3xl bg-card">
          <AlertDialogHeader className="text-start">
            <AlertDialogTitle>{t.googleNotReadyTitle}</AlertDialogTitle>
            <AlertDialogDescription className="leading-7">{t.googleNotReadyBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction className="h-11 rounded-full">{t.continueChat}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <p className="relative mt-2 text-center text-[10px] leading-4 text-muted-foreground">{t.accountSavingPending}</p>
    </section>
  );
}