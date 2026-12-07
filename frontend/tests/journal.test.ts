import assert from "node:assert/strict";
import test from "node:test";
import {
  filters,
  getChapterSequence,
  getEntryCardPhotos,
  getReflectionPhotos,
  getVisibleEntries,
} from "../src/utils/journal.ts";
import { chapterHref, chaptersHref, resolveBlogRoute } from "../src/utils/navigation.ts";
import { splitParagraphs } from "../src/utils/text.ts";

test("chapter filters keep the original chapter numbers", () => {
  assert.deepEqual(
    filters.map((filter) => getVisibleEntries(filter).length),
    [8, 4, 3, 1],
  );
  assert.deepEqual(
    getVisibleEntries("OJT").map(({ index }) => index),
    [4, 5, 6],
  );
});

test("static routes select the correct navigation item, title, and chapter jump", () => {
  const home = {
    kind: "home",
    activePage: "home",
    title: "My College Journey",
    jumpToChapters: false,
  };
  assert.deepEqual(resolveBlogRoute("home"), home);
  assert.deepEqual(resolveBlogRoute("other"), home);
  assert.deepEqual(resolveBlogRoute(chaptersHref.slice(1)), { ...home, jumpToChapters: true });
  assert.deepEqual(resolveBlogRoute("about"), {
    kind: "about",
    activePage: "about",
    title: "About",
  });
  assert.deepEqual(resolveBlogRoute("contact"), {
    kind: "contact",
    activePage: "contact",
    title: "Contact",
  });
  assert.deepEqual(resolveBlogRoute("post/missing"), {
    kind: "not-found",
    activePage: "home",
    title: "Chapter not found",
  });
});

test("chapter links resolve in reading order", () => {
  const chapters = getVisibleEntries("All Posts");
  for (const { entry, index } of chapters) {
    const href = chapterHref(entry.slug);
    assert.equal(href, `#post/${entry.slug}`);
    assert.deepEqual(resolveBlogRoute(href.slice(1)), {
      kind: "post",
      activePage: "home",
      title: entry.title,
      entry,
    });
    assert.deepEqual(getChapterSequence(entry), {
      index,
      next: chapters[index + 1]?.entry,
      total: 8,
    });
  }
});

test("the reflection has three preview photos and eleven distinct album photos", () => {
  const [{ entry }] = getVisibleEntries("Reflection");
  assert.equal(getEntryCardPhotos(entry).length, 3);
  const photos = getReflectionPhotos();
  assert.equal(photos.length, 11);
  assert.equal(new Set(photos.map(({ src }) => src)).size, 11);
});

test("blank lines separate paragraphs without splitting single line breaks", () => {
  assert.deepEqual(splitParagraphs(" \n "), []);
  assert.deepEqual(splitParagraphs("  First\nline.\n \nSecond.  "), ["First\nline.", "Second."]);
});
