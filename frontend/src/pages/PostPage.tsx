import BackLink from "../components/BackLink";
import Icon from "../components/Icon";
import ReflectionAlbum from "../components/ReflectionAlbum";
import type { Entry } from "../types/journal";
import { assetUrl } from "../utils/assetUrl";
import { categoryTone, formatChapterNumber } from "../utils/chapterDisplay";
import { getChapterSequence } from "../utils/journal";
import { chapterHref } from "../utils/navigation";
import { splitParagraphs } from "../utils/text";

export default function PostPage({ entry }: { entry: Entry }) {
  const { index, next, total } = getChapterSequence(entry);
  const isReflection = entry.category === "Reflection";
  return (
    <article className={isReflection ? "wrap post post--reflection" : "wrap post"}>
      <BackLink />
      <header className="post-header">
        <div className="post-meta">
          <span className={`entry-tag ${categoryTone[entry.category]}`}>{entry.label}</span>
          <span className="eyebrow">
            CHAPTER {formatChapterNumber(index)} / {total.toString().padStart(2, "0")}
          </span>
        </div>
        <h1>
          {entry.title}
          <span>.</span>
        </h1>
        <p>{entry.summary}</p>
      </header>
      <div className="post-body">
        {entry.sections.some(({ text }) => !text.trim()) && (
          <p className="writing-note">
            <Icon name="pen" /> Writing prompts — replace these with your own story before
            submitting.
          </p>
        )}
        {entry.sections.map(({ heading, prompt, text, photos }) => (
          <section key={heading}>
            <h2>{heading}</h2>
            {text.trim() ? (
              splitParagraphs(text).map((paragraph, i) => <p key={i}>{paragraph}</p>)
            ) : (
              <p className="prompt">{prompt}</p>
            )}
            {photos && photos.length > 0 && (
              <div className="post-photos">
                {photos.map(({ src, alt, width, height, caption }) => (
                  <figure
                    className={width > height ? "post-photo post-photo--landscape" : "post-photo"}
                    key={src}
                  >
                    <img
                      src={assetUrl(src)}
                      alt={alt}
                      width={width}
                      height={height}
                      loading="lazy"
                    />
                    {caption && <figcaption>{caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
      {isReflection && <ReflectionAlbum />}
      <nav className="post-next" aria-label="Chapter navigation">
        <BackLink />
        {next && (
          <a className="text-link" href={chapterHref(next.slug)}>
            Next: {next.title} <Icon name="arrow" />
          </a>
        )}
      </nav>
    </article>
  );
}
