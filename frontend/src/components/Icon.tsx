import type { ReactNode, SVGProps } from "react";

type IconName =
  | "book"
  | "arrow"
  | "diagonal"
  | "back"
  | "spark"
  | "case"
  | "pen"
  | "menu"
  | "close"
  | "mail"
  | "facebook"
  | "github"
  | "up";

const paths: Record<IconName, ReactNode> = {
  book: (
    <>
      <path d="M12 6a6.5 6.5 0 0 0-4.5-2H3v14h4.5a6.5 6.5 0 0 1 4.5 2 6.5 6.5 0 0 1 4.5-2H21V4h-4.5A6.5 6.5 0 0 0 12 6Z" />
      <path d="M12 6v14" />
    </>
  ),
  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  diagonal: (
    <>
      <path d="M6 18 18 6" />
      <path d="M8 6h10v10" />
    </>
  ),
  back: (
    <>
      <path d="M20 12H5" />
      <path d="m11 18-6-6 6-6" />
    </>
  ),
  spark: (
    <path d="M12 2c.9 6.7 3.3 9.1 10 10-6.7.9-9.1 3.3-10 10-.9-6.7-3.3-9.1-10-10 6.7-.9 9.1-3.3 10-10Z" />
  ),
  case: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V4h8v3M3 12a22 22 0 0 0 18 0m-9 1v3" />
    </>
  ),
  pen: (
    <>
      <path d="m13.5 6.5 4 4M4 20l4.2-.9L20 7.3a1.8 1.8 0 0 0 0-2.5l-.8-.8a1.8 1.8 0 0 0-2.5 0L4.9 15.8 4 20Z" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />,
  github: (
    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.8A5.3 5.3 0 0 0 18.8 5a4.9 4.9 0 0 0-.1-3.9S17.5.8 15 2.5a13.4 13.4 0 0 0-7 0C5.5.8 4.3 1.1 4.3 1.1a4.9 4.9 0 0 0-.1 3.9A5.3 5.3 0 0 0 2.7 9.7c0 5.3 3.2 6.5 6.2 6.8a3.4 3.4 0 0 0-.9 2.6V22" />
  ),
  up: (
    <>
      <path d="M12 20V5" />
      <path d="m6 11 6-6 6 6" />
    </>
  ),
};

export default function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
