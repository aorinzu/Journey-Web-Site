import { entries } from "../data/journal.ts";
import type { Entry, Filter } from "../types/journal.ts";

export const filters = [
  "All Posts",
  "College Years",
  "OJT",
  "Reflection",
] as const satisfies readonly Filter[];

const photosForEntry = ({ sections }: Entry) => sections.flatMap(({ photos }) => photos ?? []);

const reflectionPreview = ["first-year", "third-year", "ojt-working-with-a-team"].flatMap(
  (slug) => {
    const entry = findEntry(slug);
    return entry ? photosForEntry(entry).slice(0, 1) : [];
  },
);

export function findEntry(slug: string) {
  return entries.find((entry) => entry.slug === slug);
}

export function getVisibleEntries(filter: Filter) {
  return entries
    .map((entry, index) => ({ entry, index }))
    .filter(({ entry }) => filter === "All Posts" || entry.category === filter);
}

export function getEntryCardPhotos(entry: Entry) {
  return entry.category === "Reflection" ? reflectionPreview : photosForEntry(entry).slice(0, 1);
}

export function getReflectionPhotos() {
  return entries
    .filter(({ category }) => category !== "Reflection")
    .flatMap((entry) => photosForEntry(entry).map((photo) => ({ ...photo, label: entry.label })));
}

export function getChapterSequence(entry: Entry) {
  const index = entries.indexOf(entry);
  return { index, next: entries[index + 1], total: entries.length };
}
