import { useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { blogName } from "../data/journal";
import { assetUrl } from "../utils/assetUrl";
import type { MainPage } from "../utils/navigation";
import Icon from "./Icon";

const navigation = [
  ["Journey", "home"],
  ["About", "about"],
  ["Contact", "contact"],
] as const;

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#home" onClick={onClick}>
      <img className="brand-icon" src={assetUrl("favicon.png")} alt="" width={36} height={36} />
      <span>
        {blogName}
        <span className="brand-period" aria-hidden="true">
          .
        </span>
      </span>
    </a>
  );
}

function Header({ active }: { active: MainPage }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="wrap header-inner">
        <Brand onClick={() => setOpen(false)} />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav
          id="site-nav"
          aria-label="Main navigation"
          className={open ? "nav-links is-open" : "nav-links"}
        >
          {navigation.map(([label, link]) => (
            <a
              href={`#${link}`}
              key={link}
              aria-current={active === link ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-note">
          <span /> THE STUDENT JOURNAL
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div>
          <Brand />
          <p>A Computer Science student’s journey, one chapter at a time.</p>
        </div>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            });
            document.getElementById("main-content")?.focus({ preventScroll: true });
          }}
        >
          Back to top <Icon name="up" />
        </button>
      </div>
    </footer>
  );
}

export default function BlogLayout({
  active,
  main,
  children,
}: {
  active: MainPage;
  main: RefObject<HTMLElement | null>;
  children: ReactNode;
}) {
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
      >
        Skip to content
      </a>
      <Header active={active} />
      <main id="main-content" ref={main} tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
