'use client';

import styles from './TripSwitzerland.module.css';
import TripDays from './TripDays';
import TripIcon, { TripIconName } from './TripIcons';
import Image from 'next/image';
import { Caveat, Playfair_Display } from 'next/font/google';
import Link from 'next/link';
import { FC } from 'react';
import { switzerlandDays } from '@/data/trips/switzerland';
import { switzerlandPhotos } from '@/data/trips/photos';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
});

const highlights: { icon: TripIconName; sub: string; title: string }[] = [
  { icon: 'cableCar', sub: 'Golden Round Trip', title: 'Mt. Pilatus' },
  { icon: 'cow', sub: 'Turquoise lake walk', title: 'Oeschinensee' },
  { icon: 'hikingBoots', sub: 'Hike from Grindelwald First', title: 'Bachalpsee' },
  { icon: 'paraglider', sub: 'Over Interlaken', title: 'Paragliding' },
];

const route = [
  { days: '1-3', location: 'Lucerne & Mt. Pilatus', photo: '/trips/switzerland/lucerne-jesuit-church.jpg', type: 'Lake & Alpine' },
  { days: '4', location: 'Kandersteg & Oeschinensee', photo: '/trips/switzerland/oeschinensee.jpg', type: 'Lake Day' },
  { days: '4-7', location: 'Grindelwald & Interlaken', photo: '/trips/switzerland/interlaken-jungfrau.jpg', type: 'Jungfrau Region' },
  { days: '8-9', location: 'Zürich', photo: '/trips/switzerland/zurich-limmat.jpg', type: 'City & Culture' },
];

const TripSwitzerland: FC = () => {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <Link className={styles.backLink} href="/trips">
          <svg
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15 19l-7-7 7-7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
          Back to Travels
        </Link>

        {/* Hero */}
        <div className={styles.hero}>
          <div className={styles.heroImage}>
            <Image
              fill
              priority
              alt="Snowy peaks above the Oeschinen meadow near Kandersteg"
              sizes="100vw"
              src="/trips/switzerland/oeschinen-peaks-hero.jpg"
              style={{ objectFit: 'cover' }}
            />
            <span aria-hidden className={styles.heroCaption}>
              Snowy peaks above the Oeschinen meadow near Kandersteg
            </span>
            <span aria-hidden="true" className={styles.stamp}>
              <span className={styles.stampIcon}>🏔️</span>
              <span className={styles.stampCode}>CH</span>
            </span>
          </div>
          <div className={styles.heroContent}>
            <span className={`${styles.heroTag} ${caveat.className}`}>
              Summer 2026
            </span>
            <h1 className={`${styles.heroTitle} ${caveat.className}`}>
              Switzerland
            </h1>
            <p className={styles.heroDates}>
              June 19 <span /> June 27, 2026 <span /> 9 Days
            </p>
          </div>
        </div>

        {/* Overview Grid */}
        <div className={styles.overviewGrid}>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Arrival</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>June 19</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>Friday</div>
          </div>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Return</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>June 27</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>Saturday</div>
          </div>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Duration</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>9 Days</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>8 Nights</div>
          </div>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Style</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>Lakes & Alps</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>By train & boat</div>
          </div>
        </div>

        {/* Highlights */}
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} ${playfair.className}`}>
            Trip Highlights
          </h2>
          <div className={styles.sectionLine} />
        </div>

        <div className={styles.highlightsGrid}>
          {highlights.map((h) => (
            <div key={h.title} className={styles.highlightCard}>
              <div className={styles.highlightIcon}>
                <TripIcon name={h.icon} />
              </div>
              <div className={`${styles.highlightTitle} ${playfair.className}`}>{h.title}</div>
              <div className={`${styles.highlightSub} ${caveat.className}`}>{h.sub}</div>
            </div>
          ))}
        </div>

        {/* Route Overview */}
        <div className={styles.routeSection}>
          <div className={styles.sectionHeader}>
            <h2 className={`${styles.sectionTitle} ${playfair.className}`}>
              Route Overview
            </h2>
            <div className={styles.sectionLine} />
          </div>

          <ol className={styles.routeList}>
            {route.map((r, i) => (
              <li key={r.location} className={styles.routeItem}>
                <span className={`${styles.routeDay} ${caveat.className}`}>
                  {r.days.includes('-') ? 'Days' : 'Day'} {r.days.replace('-', '–')}
                </span>
                <span aria-hidden="true" className={styles.routeStop}>
                  <Image alt="" className={styles.routePhoto} height={144} sizes="72px" src={r.photo} width={144} />
                  <span className={styles.routeNumber}>{i + 1}</span>
                </span>
                <span className={`${styles.routeLocation} ${playfair.className}`}>{r.location}</span>
                <span className={styles.routeType}>{r.type}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Day by Day */}
        <div className={styles.sectionHeader}>
          <h2 className={`${styles.sectionTitle} ${playfair.className}`}>
            Day by Day
          </h2>
          <div className={styles.sectionLine} />
        </div>

        <TripDays days={switzerlandDays} photos={switzerlandPhotos} />
      </main>
    </div>
  );
};

export default TripSwitzerland;
