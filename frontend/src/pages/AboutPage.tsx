import BackLink from "../components/BackLink";
import Icon from "../components/Icon";
import ProfilePolaroid from "../components/ProfilePolaroid";
import ScubaCatSticker from "../components/ScubaCatSticker";
import { student } from "../data/journal";
import { chaptersHref } from "../utils/navigation";
import { splitParagraphs } from "../utils/text";

export default function AboutPage() {
  return (
    <section className="wrap info-page" aria-labelledby="about-title">
      <BackLink />
      <div className="about-layout">
        <div className="about-copy">
          <p className="eyebrow section-kicker">
            <span /> BEHIND THE JOURNAL
          </p>
          <h1 id="about-title">
            <span className="about-greeting">Hello, I’m</span> {student.name}
            <span>.</span>
          </h1>
          <p className="info-lead">Computer Science student at {student.school}.</p>
          {splitParagraphs(student.bio).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <blockquote className="about-quote">
            <span className="eyebrow">A QUOTE I KEEP WITH ME</span>
            <p>“{student.quote}”</p>
          </blockquote>
          <a className="button" href={chaptersHref}>
            Explore the chapters <Icon name="arrow" />
          </a>
        </div>
        <div className="about-art">
          <div className="graph-paper" aria-hidden="true" />
          <ProfilePolaroid className="about-photo">
            <ScubaCatSticker />
          </ProfilePolaroid>
        </div>
      </div>
    </section>
  );
}
