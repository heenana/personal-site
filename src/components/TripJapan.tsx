'use client';

// Shares the trip detail layout (hero, overview, highlights, route) with Switzerland
import styles from './TripSwitzerland.module.css';
import TripDays from './TripDays';
import TripIcon, { TripIconName } from './TripIcons';
import Image from 'next/image';
import { Caveat, Playfair_Display } from 'next/font/google';
import Link from 'next/link';
import { FC } from 'react';
import { japanDays } from '@/data/trips/japan';
import { japanPhotos } from '@/data/trips/photos';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
});

const highlights: { icon: TripIconName; sub: string; title: string }[] = [
  { icon: 'torii', sub: 'A thousand torii gates', title: 'Fushimi Inari' },
  { icon: 'matcha', sub: 'Kimono & tea ceremony', title: 'Kyoto' },
  { icon: 'deer', sub: 'Bowing deer & Tōdai-ji', title: 'Nara Park' },
  { icon: 'skyline', sub: 'Tokyo from the rooftop', title: 'Shibuya Sky' },
];

const route = [
  { days: '1-4', location: 'Tokyo', photo: '/trips/japan/asakusa-hozomon.jpg', type: 'City & Food' },
  { days: '4', location: 'Yokohama', photo: '/trips/japan/yokohama-red-brick.jpg', type: 'Day Trip' },
  { days: '5-7', location: 'Osaka', photo: '/trips/japan/dotonbori-ebisu.jpg', type: 'Street Food & Spas' },
  { days: '7', location: 'Nara', photo: '/trips/japan/nara-deer.jpg', type: 'Day Trip' },
  { days: '8-11', location: 'Kyoto', photo: '/trips/japan/fushimi-inari.jpg', type: 'Temples & Tea' },
  { days: '11-14', location: 'Tokyo', photo: '/trips/japan/shinjuku-gyoen.jpg', type: 'Shopping & Farewells' },
];

const TripJapan: FC = () => {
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
              alt="Kiyomizu-dera lit up at night above autumn maples"
              sizes="100vw"
              src="/trips/japan/kiyomizu-night-hero.jpg"
              style={{ objectFit: 'cover' }}
            />
            <span aria-hidden className={styles.heroCaption}>
              Kiyomizu-dera lit up at night above autumn maples
            </span>
            <span aria-hidden="true" className={styles.stamp}>
              <span className={styles.stampIcon}>🗻</span>
              <span className={styles.stampCode}>JP</span>
            </span>
          </div>
          <div className={styles.heroContent}>
            <span className={`${styles.heroTag} ${caveat.className}`}>
              Autumn 2026
            </span>
            <h1 className={`${styles.heroTitle} ${caveat.className}`}>
              Japan
            </h1>
            <p className={styles.heroDates}>
              Nov 13 <span /> Nov 26, 2026 <span /> 14 Days
            </p>
          </div>
        </div>

        {/* Overview Grid */}
        <div className={styles.overviewGrid}>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Arrival</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>Nov 13</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>Friday</div>
          </div>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Return</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>Nov 26</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>Thursday</div>
          </div>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Duration</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>14 Days</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>13 Nights</div>
          </div>
          <div className={styles.overviewCell}>
            <div className={styles.overviewLabel}>Cities</div>
            <div className={`${styles.overviewValue} ${playfair.className}`}>5</div>
            <div className={`${styles.overviewSub} ${caveat.className}`}>Tokyo to Kyoto</div>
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
              <li key={`${r.days}-${r.location}`} className={styles.routeItem}>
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

        <TripDays days={japanDays} photos={japanPhotos} />
      </main>
    </div>
  );
};

export default TripJapan;
