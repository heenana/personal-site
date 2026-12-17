import { FC } from 'react';
import PageHeader from './PageHeader';
import styles from './Experience.module.css';

const experiences = [
  {
    achievements: [
      'Led design system initiative, building comprehensive Storybook documentation and establishing component strategy',
      'Drove architectural decisions for component library structure and theming approach, influencing technical direction',
      'Collaborating with leadership on UX/UI redesign',
      'Refactored codebase to eliminate MUI style overrides and implement centralized theming system',
      'Provided technical mentorship, establishing best practices that improved code quality and team productivity',
    ],
    company: 'Venue.sh',
    description:
      'Driving design system initiatives and technical architecture decisions for component library development. Collaborating with leadership on UX/UI redesign and mentoring engineering teams.',
    end: 'Present',
    location: 'Remote',
    position: 'Senior Software Engineer',
    start: 'Jul 2024',
    technologies: ['React', 'TypeScript', 'Material UI', 'Storybook', 'SCSS'],
  },
  {
    achievements: [
      'Led a team of 3 front-end engineers on a sitewide redesign, improving site performance by 20% and user engagement by 30% within first month',
      'Created code review developer guide for the engineering department',
      'Contributed high-quality code across the stack while managing team activities and cross-functional collaboration',
      "Awarded first place in engineering department's hackathon and exceptional engineer award",
      'Mentored mid-level engineers and conducted interviews for senior engineer candidates',
    ],
    company: 'Dictionary.com',
    description:
      'Led a team of 3 front-end engineers to rebuild sections of the site and launch a sitewide redesign. Contributed high-quality code across the stack while managing team activities and cross-functional collaboration.',
    end: 'Jul 2024',
    location: 'Remote',
    position: 'Engineering Manager & Team Lead',
    start: 'Mar 2023',
    technologies: [
      'React',
      'Redux',
      'TypeScript',
      'Material UI',
      'Python',
      'GraphQL',
      'AWS',
    ],
  },
  {
    achievements: [
      'Optimized codebase and led high-impact initiatives resulting in 50% increase in subscriptions within 3 months',
      'Awarded rockstar employee award for dedication and initiative',
      'Collaborated cross-functionally with engineering leads and product/design teams',
      'Launched new Grammar Coach writing tool features and redesign',
      'Led the Grammar Coach team as interim manager, fostering growth and addressing issues through effective communication.',
    ],
    company: 'Dictionary.com',
    description:
      'Launched new Grammar Coach features and redesign. Led the Grammar Coach team as interim manager, fostering growth and addressing issues through effective communication.',
    end: 'Mar 2023',
    location: 'Remote',
    position: 'Senior Software Engineer',
    start: 'Oct 2021',
    technologies: [
      'React',
      'Redux',
      'TypeScript',
      'Material UI',
      'Next.js',
      'Python',
      'AWS',
    ],
  },
  {
    achievements: [
      'Led Example Sentences initiative, adding new example sentences to 100,000+ words on the site',
      'Improved CI/CD pipeline efficiency, reducing runtime by 25%',
      'Designed and implemented user-friendly features to enhance learning experience',
      'Demonstrated adaptability by quickly onboarding to full-stack development',
    ],
    company: 'Dictionary.com',
    description:
      'Led the Example Sentences initiative and transitioned from back-end to full-stack engineering.',
    end: 'Oct 2021',
    location: 'Oakland, CA',
    position: 'Software Engineer',
    start: 'Apr 2020',
    technologies: [
      'React',
      'Redux',
      'TypeScript',
      'Python',
      'PostgreSQL',
      'Docker',
      'Kubernetes',
    ],
  },
  {
    achievements: [
      'Maintained and evolved API responses to support new frontend features and ensure data accuracy',
      'Transitioned site into responsive experience while ensuring code quality and performance',
      'Conducted code reviews for Header and Discovery microservices',
      'Improved front-end features by updating outdated sections and enhancing accessibility',
    ],
    company: "Macy's",
    description:
      'Sole back-end engineer in the Search and Discovery domain. Led back-end development for header and search/browse page features.',
    end: '2020',
    location: 'San Francisco, CA',
    position: 'Software Engineer',
    start: '2017',
    technologies: [
      'Java',
      'Spring Framework',
      'Node.js',
      'JavaScript',
      'SCSS',
      'Selenium',
    ],
  },
  {
    achievements: [
      'Delivered front-end and back-end features for the Digital Support team',
    ],
    company: "Macy's",
    description:
      'Responsible for front-end deliverables and development on the Digital Support team.',
    end: 'Aug 2016',
    location: 'San Francisco, CA',
    position: 'Software Engineer Intern',
    start: 'Jun 2016',
    technologies: [
      'JavaScript',
      'Backbone.js',
      'Handlebars',
      'HTML',
      'CSS',
      'jQuery',
    ],
  },
];

// Each employer gets its own card stock
const STOCK: Record<string, string> = {
  'Dictionary.com': styles.navy,
  "Macy's": styles.oxblood,
  'Venue.sh': styles.venue,
};

const Experience: FC = () => (
  <main className={styles.main}>
    <PageHeader eyebrow="where I've been" title="Experience">
      Eight years of building, leading and shipping
    </PageHeader>

    <ol className={styles.timeline}>
      {experiences.map((exp, i) => (
        <li
          key={`${exp.company}-${exp.position}`}
          className={`${styles.item} ${i === 0 ? styles.current : ''}`}
        >
          <span aria-hidden="true" className={styles.dot} />
          <article className={`${styles.card} ${STOCK[exp.company] ?? ''}`}>
            <header className={styles.cardTop}>
              <p className={styles.company}>{exp.company}</p>
              <p className={styles.dates}>
                {exp.start} – {exp.end}
              </p>
            </header>
            <h2 className={styles.position}>{exp.position}</h2>
            <p className={styles.location}>{exp.location}</p>
            <ul className={styles.achievements}>
              {exp.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
            <p className={styles.tech}>
              <span className={styles.srOnly}>Built with </span>
              {exp.technologies.join('  ·  ')}
            </p>
          </article>
        </li>
      ))}
    </ol>
  </main>
);

export default Experience;
