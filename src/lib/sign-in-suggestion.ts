/** Offer account saving only once a visitor has started a visible chat. */
export function shouldSuggestSignIn(chats: readonly { blocked: boolean }[], dismissed: boolean): boolean {
  return !dismissed && chats.some((chat) => !chat.blocked);
}