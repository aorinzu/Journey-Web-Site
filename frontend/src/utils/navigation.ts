import { findEntry } from "./journal.ts";
import type { Entry } from "../types/journal.ts";

export type MainPage = "home" | "about" | "contact";

type BlogRoute = { title: string } & (
  | { kind: "home"; activePage: "home"; jumpToChapters: boolean }
  | { kind: "about"; activePage: "about" }
  | { kind: "contact"; activePage: "contact" }
  | { kind: "post"; activePage: "home"; entry: Entry }
  | { kind: "not-found"; activePage: "home" }
);

const chapterPrefix = "post/";
export const chaptersAnchor = "chapters";
export const chaptersHref = `#${chaptersAnchor}`;
export const chapterHref = (slug: string) => `#${chapterPrefix}${slug}`;

export function resolveBlogRoute(hash: string): BlogRoute {
  if (hash.startsWith(chapterPrefix)) {
    const entry = findEntry(hash.slice(chapterPrefix.length));
    return entry
      ? { kind: "post", activePage: "home", title: entry.title, entry }
      : { kind: "not-found", activePage: "home", title: "Chapter not found" };
  }

  switch (hash) {
    case "about":
      return { kind: "about", activePage: "about", title: "About" };
    case "contact":
      return { kind: "contact", activePage: "contact", title: "Contact" };
    default:
      return {
        kind: "home",
        activePage: "home",
        title: "My College Journey",
        jumpToChapters: hash === chaptersAnchor,
      };
  }
}
