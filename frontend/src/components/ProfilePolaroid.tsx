import type { ReactNode } from "react";
import { heroPhoto } from "../data/journal";
import { assetUrl } from "../utils/assetUrl";

export default function ProfilePolaroid({
  className,
  priority = false,
  children,
}: {
  className?: string;
  priority?: boolean;
  children?: ReactNode;
}) {
  return (
    <figure className={className ? `polaroid ${className}` : "polaroid"}>
      <div className="tape" aria-hidden="true" />
      <img
        src={assetUrl(heroPhoto.src)}
        alt={heroPhoto.alt}
        width={heroPhoto.width}
        height={heroPhoto.height}
        fetchPriority={priority ? "high" : undefined}
      />
      {children}
      <figcaption>{heroPhoto.caption}</figcaption>
    </figure>
  );
}
