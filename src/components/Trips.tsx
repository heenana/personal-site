'use client';

import styles from './Trips.module.css';
import Image from 'next/image';
import { Caveat, Playfair_Display } from 'next/font/google';
import Link from 'next/link';
import { FC } from 'react';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
});

interface Trip {
  id: string;
  title: string;
  location: string;
  dates: string;
  description: string;
  image: string;
  highlights: string[];
  stamp: { icon: string; code: string };
  comingSoon?: boolean;
}

const trips: Trip[] = [
  {
    id: 'switzerland',
    title: 'Switzerland',
    location: 'Lucerne, Grindelwald & Zürich',
    dates: 'June 19–27, 2026',
    description:
      'Nine days of lakes, trains, and alpine trails, from the summit of Mt. Pilatus and turquoise Oeschinensee to paragliding over Interlaken and hikes above Grindelwald.',
    image:
      'https://images.unsplash.com/photo-1527095655060-4026c4af2b25?w=1200&q=80',
    highlights: ['Mt. Pilatus', 'Oeschinensee', 'Paragliding', 'Bachalpsee'],
    stamp: { icon: '🏔️', code: 'CH' },
  },
  {
    id: 'japan',
    title: 'Japan',
    location: 'Tokyo, Yokohama, Osaka, Nara & Kyoto',
    dates: 'Nov 13–26, 2026',
    description:
      "Two autumn weeks of temples, neon-lit streets, and far too much matcha. From Tokyo's bustling energy to Osaka's street food and Kyoto's timeless beauty.",
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
    highlights: ['Fushimi Inari', 'Kimono in Kyoto', 'Nara Park', 'Shibuya Sky'],
    stamp: { icon: '🗻', code: 'JP' },
  },
  {
    id: 'aruba',
    title: 'Aruba',
    location: 'One Happy Island',
    dates: 'Dec 19–26, 2026',
    description:
      'A week of white sand, turquoise water, and Caribbean sunsets to close out the year.',
    image:
      'https://images.unsplash.com/photo-1683782440921-823862401342?w=1200&q=80',
    highlights: ['Beaches', 'Snorkeling', 'Sunsets'],
    stamp: { icon: '🌴', code: 'AW' },
    comingSoon: true,
  },
];

const TripCardContents: FC<{ trip: Trip }> = ({ trip }) => (
  <>
    <div className={styles.photo}>
      <Image
        fill
        alt={trip.title}
        sizes="(max-width: 968px) 100vw, 50vw"
        src={trip.image}
        style={{ objectFit: 'cover' }}
      />
      <span aria-hidden="true" className={styles.stamp}>
        <span className={styles.stampIcon}>{trip.stamp.icon}</span>
        <span className={styles.stampCode}>{trip.stamp.code}</span>
      </span>
    </div>
    <div className={styles.caption}>
      <div className={styles.captionTop}>
        <h2 className={`${styles.tripTitle} ${caveat.className}`}>
          {trip.title}
        </h2>
        <span className={`${styles.tripDates} ${caveat.className}`}>
          {trip.dates}
        </span>
      </div>
      <p className={styles.tripLocation}>{trip.location}</p>
      <p className={styles.tripDescription}>{trip.description}</p>
      <ul className={styles.tripHighlights}>
        {trip.highlights.map((highlight) => (
          <li key={highlight} className={styles.highlight}>
            {highlight}
          </li>
        ))}
      </ul>
      {!trip.comingSoon && (
        <span className={`${styles.cta} ${caveat.className}`}>
          open the journal →
        </span>
      )}
    </div>
  </>
);

const Trips: FC = () => {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={`${styles.eyebrow} ${caveat.className}`}>
            a little travel journal
          </p>
          <h1 className={playfair.className}>Travels</h1>
          <p className={`${styles.subtitle} ${playfair.className}`}>
            Adventures near and far
          </p>

          <svg
            aria-hidden="true"
            className={styles.flightPath}
            fill="none"
            viewBox="0 0 320 60"
          >
            <path
              d="M8 44 C 80 4, 150 4, 200 30 S 280 52, 296 22"
              stroke="currentColor"
              strokeDasharray="4 6"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
            <circle cx="8" cy="44" fill="currentColor" r="3.5" />
            <text className={styles.plane} fontSize="20" x="290" y="22">
              ✈
            </text>
          </svg>
        </header>

        <div className={styles.tripGrid}>
          {trips.map((trip) =>
            trip.comingSoon ? (
              <div
                key={trip.id}
                className={`${styles.tripCard} ${styles.comingSoon}`}
              >
                <span
                  className={`${styles.comingSoonBadge} ${caveat.className}`}
                >
                  coming soon ✿
                </span>
                <TripCardContents trip={trip} />
              </div>
            ) : (
              <Link
                key={trip.id}
                className={styles.tripCard}
                href={`/trips/${trip.id}`}
              >
                <TripCardContents trip={trip} />
              </Link>
            ),
          )}
        </div>
      </main>
    </div>
  );
};

export default Trips;
