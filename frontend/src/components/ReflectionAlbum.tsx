import Icon from "./Icon";
import { assetUrl } from "../utils/assetUrl";
import { formatChapterNumber } from "../utils/chapterDisplay";
import { getReflectionPhotos } from "../utils/journal";

export default function ReflectionAlbum() {
  const photos = getReflectionPhotos();
  const rowSize = 3;
  const rows = Array.from({ length: Math.ceil(photos.length / rowSize) }, (_, index) =>
    photos.slice(index * rowSize, (index + 1) * rowSize),
  );

  return (
    <section className="reflection-album" aria-labelledby="album-title">
      <header className="album-heading">
        <div>
          <p className="eyebrow section-kicker">
            <span /> FROM THE CAMERA ROLL
          </p>
          <h2 id="album-title">
            College in Pictures<span>.</span>
          </h2>
        </div>
        <span className="album-count eyebrow">{photos.length} PHOTOS</span>
      </header>
      <p className="album-description">
        From the friends I met in first year to my farewell at DLSMHSI. Open any photo for a closer
        look.
      </p>
      <div className="album-grid">
        {rows.map((row, rowIndex) => (
          <div className="album-row" key={row[0].src}>
            {row.map(({ src, alt, width, height, caption, label }, index) => (
              <figure className="album-print" key={src} style={{ flexGrow: width / height }}>
                <a
                  href={assetUrl(src)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View photo in a new tab: ${caption ?? alt}`}
                >
                  <img src={assetUrl(src)} alt={alt} width={width} height={height} loading="lazy" />
                  <span className="album-open">
                    <Icon name="diagonal" />
                  </span>
                </a>
                <figcaption>
                  <span>{label}</span>
                  <span aria-hidden="true">{formatChapterNumber(rowIndex * rowSize + index)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
