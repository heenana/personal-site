import { FC, ReactNode } from 'react';
import styles from './PageHeader.module.css';

// The shared page masthead: a handwritten eyebrow, a serif title and an
// italic subtitle, matching the Trips and Recipes headers.
const PageHeader: FC<{
  eyebrow: string;
  title: string;
  children?: ReactNode;
}> = ({ eyebrow, title, children }) => (
  <header className={styles.header}>
    <p className={styles.eyebrow}>{eyebrow}</p>
    <h1 className={styles.title}>{title}</h1>
    {children && <p className={styles.subtitle}>{children}</p>}
    <span aria-hidden="true" className={styles.ornament} />
  </header>
);

export default PageHeader;
