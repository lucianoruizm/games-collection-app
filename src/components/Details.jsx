import { useEffect, useState } from 'react';
import styles from './Details.module.css'

export const Details = ({ gameDetails, gameScreenshots}) => {
    const {
        name,
        released,
        platforms,
        // background_image,
        genres,
        description_raw,
    } = gameDetails;

    const screenshots = gameScreenshots.results || [];
    const [selectedIndex, setSelectedIndex] = useState(null);

    useEffect(() => {
      if (selectedIndex === null) return;
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setSelectedIndex(null);
        if (e.key === 'ArrowRight') setSelectedIndex((i) => (i + 1) % screenshots.length);
        if (e.key === 'ArrowLeft') setSelectedIndex((i) => (i - 1 + screenshots.length) % screenshots.length);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedIndex, screenshots.length]);

  return (
    <>
    <div className={styles.detailsContainer}>
          <div className={`${styles.col} ${styles.gameDetails}`}>
             <p><strong>Name: </strong>{name}</p>
             <p><strong>Genres: </strong> {genres?.map(nam => nam.name).join(", ")}</p>
             <p><strong>Release date: </strong>{released}</p>
             <p><strong>Platforms: </strong> {platforms?.map(plat => plat.platform.name).join(", ")}</p>
             <p>
               <strong>Description: </strong>
               {description_raw}
             </p>
          </div>
          {/* <img className={`${styles.col} ${styles.gameImage}`} src={background_image} alt={name} /> */}
          <div className={styles.imagesContainer}>
            { screenshots.map((screenshot, index) => (
              <button
                key={screenshot.id}
                type="button"
                className={styles.imageContainer}
                onClick={() => setSelectedIndex(index)}
                aria-label={`Expand screenshot ${index + 1}`}
              >
                <img
                  className={`${styles.gameImage}`}
                  src={screenshot.image}
                  alt={`${name} screenshot ${index + 1}`}
                />
              </button>
            ))}
          </div>
        </div>
        {selectedIndex !== null && screenshots[selectedIndex] && (
          <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedIndex(null)
            }}
          >
            <button
              type="button"
              className={styles.closeButton}
              onClick={() => setSelectedIndex(null)}
              aria-label="Close image"
            >
              &times;
            </button>
            {screenshots.length > 1 && (
              <button
                type="button"
                className={`${styles.navButton} ${styles.prevButton}`}
                onClick={() => setSelectedIndex((i) => (i - 1 + screenshots.length) % screenshots.length)}
                aria-label="Previous screenshot"
              >
                &#8249;
              </button>
            )}
            <img
              className={styles.lightboxImage}
              src={screenshots[selectedIndex].image}
              alt={`${name} screenshot ${selectedIndex + 1}`}
            />
            {screenshots.length > 1 && (
              <button
                type="button"
                className={`${styles.navButton} ${styles.nextButton}`}
                onClick={() => setSelectedIndex((i) => (i + 1) % screenshots.length)}
                aria-label="Next screenshot"
              >
                &#8250;
              </button>
            )}
          </div>
        )}
    </>
  )
}