import Icon from "./Icon";
import ProfilePolaroid from "./ProfilePolaroid";
import { chaptersHref } from "../utils/navigation";

export default function JourneyHero() {
  return (
    <>
      <section className="wrap hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker">
            <Icon name="spark" /> A COMPUTER SCIENCE JOURNAL
          </p>
          <h1 id="hero-title">
            My College{" "}
            <em>
              Journey<span>.</span>
              <svg viewBox="0 0 320 17" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 13C91 2 213-1 316 6M49 15c89-8 171-9 243-6" />
              </svg>
            </em>
          </h1>
          <p className="hero-description">
            From my first line of code to my first day on the job. A little scrapbook of the
            projects, people, and lessons along the way.
          </p>
          <div className="hero-actions">
            <a className="button" href={chaptersHref}>
              Explore the chapters <Icon name="arrow" />
            </a>
            <a className="text-link" href="#about">
              About me <Icon name="diagonal" />
            </a>
          </div>
        </div>
        <div className="hero-art">
          <div className="graph-paper" aria-hidden="true" />
          <svg className="hero-sparks" viewBox="0 0 75 76" fill="none" aria-hidden="true">
            <path d="M26 15c-.2 15-5 21-19 24 14 .4 21 6.5 23 19 .7-14 6-21 19-24-14 .6-21-5-23-19Z" />
            <path d="M55 1c.3 9-2.2 13-10 16 9-.2 13 3 15 10-.1-8.4 2.6-12.7 10-15C61 12.2 57 9 55 1ZM13 60c.8 4.5-1 7-6 9 5.3-.6 8 1.3 9 5.5-.5-5.1 1.7-8.1 6-9.4-5 .3-7.6-1-9-5.1Z" />
          </svg>
          <ProfilePolaroid priority />
          <svg className="hero-swirl" viewBox="0 0 93 56" fill="none" aria-hidden="true">
            <path d="M90 37c-17 11-41 19-60 15C15 49 9 37 15 25c4-9 20-9 20 1 0 12-20 7-29-20m0 0L2 21M6 6l14 7" />
          </svg>
        </div>
      </section>
      <div className="journey-strip">
        <div className="wrap strip-inner">
          <span>
            <Icon name="book" /> 4 YEARS OF LEARNING
          </span>
          <span>
            <Icon name="case" /> 3 OJT STORIES
          </span>
          <span>
            <Icon name="pen" /> 1 FINAL REFLECTION
          </span>
        </div>
      </div>
    </>
  );
}
