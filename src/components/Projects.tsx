import { FC } from 'react';
import PageHeader from './PageHeader';
import styles from './Projects.module.css';

const projects = [
  {
    company: 'Venue.sh',
    description:
      'Led the design system initiative at Venue.sh, building a comprehensive component library with Storybook documentation. Refactored codebase to eliminate MUI style overrides and implement centralized theming, establishing maintainable patterns across the organization.',
    technologies: ['React', 'TypeScript', 'Material UI', 'Storybook', 'SCSS'],
    title: 'Design System & Component Library',
  },
  {
    company: 'Dictionary.com',
    description:
      'Led a team of 3 engineers to rebuild major sections and launch a sitewide redesign. Improved site performance by 20% and user engagement by 30% within the first month post-launch.',
    technologies: ['React', 'Redux', 'TypeScript', 'GraphQL', 'AWS'],
    title: 'Dictionary.com Site Redesign',
  },
  {
    company: 'Dictionary.com',
    description:
      'Launched new features and redesign for Grammar Coach, a writing assistance tool. Optimized codebase and led high-impact initiatives resulting in a 50% increase in subscriptions within 3 months.',
    technologies: ['React', 'Redux', 'TypeScript', 'Material UI', 'Next.js'],
    title: 'Grammar Coach Writing Tool',
  },
  {
    company: 'Dictionary.com',
    description:
      'Led the initiative to add new example sentences to 100,000+ words on Dictionary.com. Designed and implemented user-friendly features to enhance the learning experience for millions of users.',
    technologies: ['React', 'Redux', 'TypeScript', 'Python', 'PostgreSQL'],
    title: 'Example Sentences Initiative',
  },
  {
    company: "Macy's",
    description:
      "Led back-end development for major header and search/browse page redesigns at Macy's. Transitioned the site into a responsive experience while ensuring code quality and performance enhancements.",
    technologies: ['Java', 'Spring Framework', 'Node.js', 'JavaScript', 'SCSS'],
    title: "Macy's Header & Search Redesign",
  },
  {
    company: 'Dictionary.com',
    description:
      'Improved CI/CD pipeline efficiency at Dictionary.com, reducing runtime by 25%. Implemented testing strategies and best practices that contributed to a culture of excellence within the team.',
    technologies: ['Jenkins', 'Semaphore', 'Docker', 'Kubernetes', 'AWS'],
    title: 'CI/CD Pipeline Optimization',
  },
];

const DOMAINS: Record<string, string> = {
  'Dictionary.com': 'dictionary.com',
  "Macy's": 'macys.com',
  'Venue.sh': 'venue.sh',
};

const Projects: FC = () => (
  <main className={styles.main}>
    <PageHeader eyebrow="selected work" title="Projects">
      A few highlights from across my career
    </PageHeader>

    <ol className={styles.grid}>
      {projects.map((project, i) => (
        <li key={project.title} className={styles.window}>
          <div aria-hidden="true" className={styles.chrome}>
            <span className={styles.lights}>
              <i />
              <i />
              <i />
            </span>
            <span className={styles.address}>
              {DOMAINS[project.company] ?? project.company}
            </span>
            <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
          </div>
          <article className={styles.page}>
            <p className={styles.company}>{project.company}</p>
            <h2 className={styles.title}>{project.title}</h2>
            <p className={styles.description}>{project.description}</p>
            <ul aria-label="Built with" className={styles.tech}>
              {project.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </article>
        </li>
      ))}
    </ol>
  </main>
);

export default Projects;
