import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { blogName } from "../data/journal";
import { chaptersAnchor, resolveBlogRoute } from "../utils/navigation";

function currentHash() {
  return window.location.hash.slice(1) || "home";
}

export function useBlogNavigation() {
  const [hash, setHash] = useState(currentHash);
  const main = useRef<HTMLElement>(null);
  const previousHash = useRef(hash);
  const route = resolveBlogRoute(hash);
  const { title } = route;
  const jumpToChapters = route.kind === "home" && route.jumpToChapters;

  useEffect(() => {
    const update = () => setHash(currentHash());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  useEffect(() => {
    document.title = `${title} | ${blogName}`;
  }, [title]);

  useLayoutEffect(() => {
    const changed = hash !== previousHash.current;
    if (jumpToChapters) {
      const chapters = document.getElementById(chaptersAnchor);
      chapters?.scrollIntoView();
      if (changed) chapters?.focus({ preventScroll: true });
    } else if (changed) {
      window.scrollTo({ top: 0 });
      main.current?.focus({ preventScroll: true });
    }
    previousHash.current = hash;
  }, [hash, jumpToChapters]);

  return { route, main };
}
