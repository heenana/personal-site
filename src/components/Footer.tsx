import Link from 'next/link';
import { FC } from 'react';
import { GITHUB_URL, LINKEDIN_URL } from '@/constants';
import styles from './Footer.module.css';

const Footer: FC = () => (
  <footer className={styles.footer}>
    <div className={styles.inner}>
      <div>
        <p className={styles.signoff}>Thanks for stopping by.</p>
        <p className={styles.meta}>
          © {new Date().getFullYear()} Heena Narottam · Austin, Texas
        </p>
      </div>
      <ul className={styles.links}>
        <li>
          <a href={GITHUB_URL} rel="noopener noreferrer" target="_blank">
            GitHub ↗
          </a>
        </li>
        <li>
          <a href={LINKEDIN_URL} rel="noopener noreferrer" target="_blank">
            LinkedIn ↗
          </a>
        </li>
        <li>
          <Link href="/contact">Say hello →</Link>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
