import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import PageHeader from './PageHeader';
import styles from './About.module.css';

const FACTS = [
  { label: 'Based in', value: 'Austin, Texas' },
  { label: 'Experience', value: '8+ years' },
  { label: 'Currently', value: 'Venue.sh' },
  { label: 'Studied', value: 'B.S. Computer Science, UT Austin' },
];

const SKILLS = [
  {
    group: 'Front end',
    items: [
      'JavaScript',
      'TypeScript',
      'React',
      'Redux',
      'Next.js',
      'Material UI',
      'HTML5/CSS3',
      'SASS/SCSS',
      'Storybook',
    ],
  },
  { group: 'Testing', items: ['Jest', 'Cypress'] },
  {
    group: 'Back end & data',
    items: ['Node.js', 'Python', 'GraphQL', 'PostgreSQL'],
  },
  { group: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Kubernetes'] },
];

const About: FC = () => (
  <main className={styles.main}>
    <PageHeader eyebrow="a little about me" title="About">
      Engineer, mentor, traveller &amp; home cook
    </PageHeader>

    <div className={styles.content}>
      <aside className={styles.aside}>
        <figure className={styles.polaroid}>
          <div className={styles.photo}>
            <Image
              fill
              alt="Heena standing by a mountain lake"
              sizes="(width <= 860px) 80vw, 340px"
              src="/images/about.jpg"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <figcaption>mountain lake days</figcaption>
        </figure>

        <dl className={styles.facts}>
          {FACTS.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <article className={styles.bio}>
        <h2>Hi, I&apos;m Heena.</h2>
        <p className={styles.lead}>
          I&apos;m a Senior Software Engineer based in Austin, TX, with over 8
          years of experience building scalable web applications and leading
          engineering teams. I specialize in front-end development with a strong
          full-stack background, driving technical excellence and mentoring team
          members to deliver high-quality solutions.
        </p>
        <p>
          Currently, I&apos;m working at Venue.sh where I lead design system
          initiatives on the engineering side, drive architectural decisions
          for component libraries, and mentor my peers. Previously, I led
          front-end teams at Dictionary.com and worked as a backend engineer at
          Macy&apos;s, consistently delivering impactful projects that improved
          user experience and business metrics.
        </p>
        <p>
          I graduated from the University of Texas at Austin with a Bachelor of
          Science in Computer Science. I&apos;m passionate about creating
          maintainable codebases, establishing best practices, and fostering
          collaborative engineering cultures.
        </p>
        <p>
          In my free time I enjoy travelling, rock climbing, and trying new
          recipes. Take a peek at my <Link href="/trips">travel journal</Link>{' '}
          and some of my <Link href="/recipes">favorite recipes</Link>.
        </p>

        <section aria-labelledby="skills" className={styles.skills}>
          <h3 id="skills">Skills &amp; Technologies</h3>
          {SKILLS.map(({ group, items }) => (
            <div key={group} className={styles.skillGroup}>
              <h4>{group}</h4>
              <ul>
                {items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </article>
    </div>
  </main>
);

export default About;
