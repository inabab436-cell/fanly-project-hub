import { describe, expect, it } from "vitest";
import { shouldSuggestSignIn } from "@/lib/sign-in-suggestion";

describe("optional Google suggestion", () => {
  it("does not suggest registration before a chat exists", () => {
    expect(shouldSuggestSignIn([], false)).toBe(false);
  });
  it("suggests registration after starting any visible chat", () => {
    expect(shouldSuggestSignIn([{ blocked: false }], false)).toBe(true);
  });
  it("lets the visitor dismiss the suggestion", () => {
    expect(shouldSuggestSignIn([{ blocked: false }], true)).toBe(false);
  });
  it("does not suggest saving when only blocked chats exist", () => {
    expect(shouldSuggestSignIn([{ blocked: true }], false)).toBe(false);
  });
});