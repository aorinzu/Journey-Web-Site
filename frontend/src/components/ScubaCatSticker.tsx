import { useEffect, useState } from "react";
import { assetUrl } from "../utils/assetUrl";

export default function ScubaCatSticker() {
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = ({ matches }: MediaQueryListEvent) => setPaused(matches);
    preference.addEventListener("change", onChange);
    return () => preference.removeEventListener("change", onChange);
  }, []);

  return (
    <button type="button" className="scuba-sticker" onClick={() => setPaused((value) => !value)}>
      <img
        src={assetUrl(paused ? "photos/scuba-cat-poster.webp" : "photos/scuba-cat-loop.webp")}
        alt=""
        width="208"
        height="224"
      />
      <span className="scuba-sticker-bubble">
        <span>Hi! Let’s dance!</span>
        <span className="scuba-sticker-hint">{paused ? "Tap to dance" : "Tap to pause"}</span>
        <span className="sr-only"> (scuba cat animation)</span>
      </span>
    </button>
  );
}
