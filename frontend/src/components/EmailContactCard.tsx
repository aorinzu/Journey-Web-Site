import Icon from "./Icon";

export default function EmailContactCard({ email }: { email: string }) {
  const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

  return (
    <li>
      <a
        className="contact-card contact-card--mail"
        href={composeUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <div className="contact-card-top">
          <span className="contact-icon">
            <Icon name="mail" />
          </span>
          <Icon className="contact-arrow" name="diagonal" />
        </div>
        <div>
          <h2>Email</h2>
          <p>{email}</p>
        </div>
        <span className="contact-action">
          Open Gmail <span className="sr-only">(opens in a new tab)</span>
        </span>
      </a>
    </li>
  );
}
