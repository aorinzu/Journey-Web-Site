import BackLink from "../components/BackLink";
import EmailContactCard from "../components/EmailContactCard";
import Icon from "../components/Icon";
import { student } from "../data/journal";

const sourceRepository = `${student.socials.github}/JourneyBlogWebsite`;

const socialLinks = [
  {
    icon: "facebook",
    title: "Facebook",
    detail: `@${student.socials.facebook}`,
    href: `https://www.facebook.com/${student.socials.facebook}`,
    action: "Visit my profile",
  },
  {
    icon: "github",
    title: "GitHub",
    detail: sourceRepository,
    href: `https://github.com/${sourceRepository}`,
    action: "View source code",
  },
] as const;

export default function ContactPage() {
  return (
    <section className="wrap info-page contact-page" aria-labelledby="contact-title">
      <BackLink />
      <p className="eyebrow section-kicker">
        <span /> GET IN TOUCH
      </p>
      <h1 id="contact-title">
        Say hello<span>.</span>
      </h1>
      <p className="info-lead">
        Thanks for visiting my website! If you have any questions about me or my college journey,
        feel free to reach out below. You can also visit my GitHub repository to see the source code
        for this blog.
      </p>
      <ul className="contact-grid">
        <EmailContactCard email={student.email} />
        {socialLinks.map(({ icon, title, detail, href, action }) => (
          <li key={title}>
            <a
              className={`contact-card contact-card--${icon}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="contact-card-top">
                <span className="contact-icon">
                  <Icon name={icon} />
                </span>
                <Icon className="contact-arrow" name="diagonal" />
              </div>
              <div>
                <h2>{title}</h2>
                <p>{detail}</p>
              </div>
              <span className="contact-action">
                {action}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
