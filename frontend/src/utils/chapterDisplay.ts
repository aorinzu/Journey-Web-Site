import type { Category } from "../types/journal";

export const categoryTone: Record<Category, string> = {
  "College Years": "college",
  OJT: "internship",
  Reflection: "reflection",
};
export const formatChapterNumber = (index: number) => String(index + 1).padStart(2, "0");
