import { useRef, useState } from "react";
import Icon from "./Icon";

export default function EmailContactCard({ email }: { email: string }) {
  const emailAddress = useRef<HTMLParagraphElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      const selection = window.getSelection();
      if (selection && emailAddress.current) {
        const range = document.createRange();
        range.selectNodeContents(emailAddress.current);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyStatus("manual");
    }
  }

  return (
    <li>
      <div className="contact-card contact-card--mail">
        <div className="contact-card-top">
          <span className="contact-icon">
            <Icon name="mail" />
          </span>
        </div>
        <div>
          <h2>Email</h2>
          <p ref={emailAddress}>{email}</p>
        </div>
        <div className="contact-action">
          <button type="button" className="contact-copy" onClick={copyEmail}>
            {copyStatus === "copied" ? "Copied!" : "Copy email"}
          </button>
          <div role="status">
            {copyStatus === "copied" && <span className="sr-only">Email address copied.</span>}
            {copyStatus === "manual" && <p>Select and copy the address above.</p>}
          </div>
        </div>
      </div>
    </li>
  );
}
