import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { GITHUB_URL, LINKEDIN_URL } from '@/constants';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import styles from './Intro.module.css';

const sections = [
  {
    href: '/experience',
    text: "Eight years across Venue.sh, Dictionary.com and Macy's.",
    title: 'Experience',
  },
  {
    href: '/projects',
    text: 'Highlights, from design systems to sitewide redesigns.',
    title: 'Projects',
  },
  {
    href: '/trips',
    text: 'A travel journal of trains, temples and alpine lakes.',
    title: 'Travels',
  },
  {
    href: '/recipes',
    text: 'The things I cook on repeat, plus two-pot dinners.',
    title: 'Recipes',
  },
];

const Intro: FC = () => (
  <main className={styles.main}>
    <section className={styles.hero}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>hi, I&apos;m Heena!</p>
        <h1 className={styles.title}>
          I build clean, <em>user-focused</em> web applications.
        </h1>
        <p className={styles.lead}>
          I&apos;m a senior software engineer in Austin, Texas, with 8+ years of
          experience leading front-end teams, building design systems and
          shipping full-stack features.
        </p>

        <div className={styles.actions}>
          <Link className={styles.primary} href="/projects">
            See my work <span aria-hidden="true">→</span>
          </Link>
          <Link className={styles.secondary} href="/contact">
            Get in touch
          </Link>
          <span aria-hidden="true" className={styles.divider} />
          <a
            aria-label="GitHub"
            className={styles.social}
            href={GITHUB_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <GitHubIcon />
          </a>
          <a
            aria-label="LinkedIn"
            className={styles.social}
            href={LINKEDIN_URL}
            rel="noopener noreferrer"
            target="_blank"
          >
            <LinkedInIcon />
          </a>
        </div>
      </div>

      <figure className={styles.polaroid}>
        <div className={styles.photo}>
          <Image
            fill
            priority
            alt="Heena sitting on hay bales at a pumpkin patch"
            sizes="(width <= 860px) 80vw, 380px"
            src="/images/profile.jpg"
            style={{ objectFit: 'cover' }}
          />
        </div>
        <figcaption>pumpkin patch season</figcaption>
      </figure>
    </section>

    <section hidden aria-labelledby="explore" className={styles.explore}>
      <h2 className={styles.exploreLabel} id="explore">
        Around the site
      </h2>
      <ul className={styles.cards}>
        {sections.map(({ href, text, title }, i) => (
          <li key={href}>
            <Link className={styles.card} href={href}>
              <span className={styles.number}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={styles.cardTitle}>{title}</span>
              <span className={styles.cardText}>{text}</span>
              <span aria-hidden="true" className={styles.cardArrow}>
                Open →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  </main>
);

export default Intro;
