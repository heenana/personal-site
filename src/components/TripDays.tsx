import styles from './TripDays.module.css';
import { Caveat } from 'next/font/google';
import Image from 'next/image';
import { FC } from 'react';
import { Day, DayPhoto } from '@/data/trips/types';

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
});

const TripDays: FC<{ days: Day[]; photos?: Record<string, DayPhoto> }> = ({
  days,
  photos = {},
}) => (
  <ol className={styles.dayGrid}>
    {days.map((day, i) => (
      <li key={day.date} className={styles.dayCard}>
        {photos[day.date] && (
          <figure className={styles.photoFrame}>
            <div className={styles.photo}>
              <Image
                fill
                alt={photos[day.date].alt}
                sizes="(max-width: 968px) 100vw, 520px"
                src={photos[day.date].src}
                style={{ objectFit: 'cover' }}
              />
              <span aria-hidden className={styles.photoCaption}>
                {photos[day.date].alt}
              </span>
            </div>
            {photos[day.date].credit && (
              <figcaption className={styles.credit}>
                Photo:{' '}
                <a
                  href={photos[day.date].source}
                  rel="noreferrer"
                  target="_blank"
                >
                  {photos[day.date].credit}
                </a>{' '}
                · {photos[day.date].license}
              </figcaption>
            )}
          </figure>
        )}
        <div className={styles.dayHeader}>
          <span className={styles.dayNumber}>Day {i + 1}</span>
          <span className={`${styles.dayDate} ${caveat.className}`}>
            {day.weekday}, {day.date}
          </span>
        </div>
        <h3 className={`${styles.dayCity} ${caveat.className}`}>{day.city}</h3>
        {day.theme && <p className={styles.dayTheme}>{day.theme}</p>}
        <ul className={styles.stopList}>
          {day.stops.map((stop) => (
            <li key={stop.name} className={styles.stop}>
              <span className={styles.stopName}>
                {stop.name}
                {stop.booked && <span className={styles.booked}>booked</span>}
              </span>
              {stop.note && (
                <span className={styles.stopNote}>{stop.note}</span>
              )}
            </li>
          ))}
        </ul>
        {day.stay && (
          <p className={`${styles.stay} ${caveat.className}`}>
            <span aria-hidden="true">⌂</span> {day.stay}
          </p>
        )}
      </li>
    ))}
  </ol>
);

export default TripDays;
