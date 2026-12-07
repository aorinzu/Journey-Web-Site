import Icon from "../components/Icon";
import JourneyHero from "../components/JourneyHero";
import type { Entry, Filter } from "../types/journal";
import { assetUrl } from "../utils/assetUrl";
import { categoryTone, formatChapterNumber } from "../utils/chapterDisplay";
import { filters, getEntryCardPhotos, getVisibleEntries } from "../utils/journal";
import { chapterHref, chaptersAnchor } from "../utils/navigation";

function EntryCard({ entry, index }: { entry: Entry; index: number }) {
  const photos = getEntryCardPhotos(entry);

  return (
    <li>
      <article className="entry-card">
        <a
          className="entry-link"
          href={chapterHref(entry.slug)}
          aria-labelledby={`title-${entry.slug}`}
        >
          {photos.length > 0 && (
            <div className={photos.length > 1 ? "entry-media entry-media--collage" : "entry-media"}>
              {photos.map(({ src, alt, width, height }) => (
                <img
                  key={src}
                  src={assetUrl(src)}
                  alt={alt}
                  width={width}
                  height={height}
                  loading="lazy"
                />
              ))}
            </div>
          )}
          <div className="entry-copy">
            <div className="entry-meta">
              <span className={`entry-tag ${categoryTone[entry.category]}`}>{entry.label}</span>
              <span className="entry-number" aria-hidden="true">
                {formatChapterNumber(index)}
              </span>
            </div>
            <h3 id={`title-${entry.slug}`}>{entry.title}</h3>
            <p>{entry.summary}</p>
            <span className="entry-read">
              Read story <Icon name="arrow" />
            </span>
          </div>
        </a>
      </article>
    </li>
  );
}

export default function JourneyPage({
  filter,
  setFilter,
}: {
  filter: Filter;
  setFilter: (filter: Filter) => void;
}) {
  const visible = getVisibleEntries(filter);

  return (
    <>
      <JourneyHero />
      <section
        id={chaptersAnchor}
        className="wrap chapters"
        aria-labelledby="chapters-title"
        tabIndex={-1}
      >
        <header className="chapter-header">
          <div>
            <p className="eyebrow section-kicker">
              <span /> THE JOURNAL
            </p>
            <h2 id="chapters-title">
              The Chapters<span>.</span>
            </h2>
          </div>
          <p>Every moment, a piece of my story.</p>
        </header>
        <div className="filters" role="group" aria-label="Filter entries">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {visible.length} {visible.length === 1 ? "entry" : "entries"} shown
        </p>
        <ul className="entry-grid">
          {visible.map(({ entry, index }) => (
            <EntryCard key={entry.slug} entry={entry} index={index} />
          ))}
        </ul>
      </section>
    </>
  );
}
