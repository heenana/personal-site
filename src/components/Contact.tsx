'use client';

import { FC } from 'react';
import ContactForm from '@/components/ContactForm';
import { GITHUB_URL, LINKEDIN_URL } from '@/constants';
import PageHeader from './PageHeader';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import styles from './Contact.module.css';

const Contact: FC = () => (
  <main className={styles.main}>
    <PageHeader eyebrow="say hello" title="Contact">
      Have a question or want to work together? I&apos;d love to hear from you.
    </PageHeader>

    <div className={styles.content}>
      <aside className={styles.info}>
        <h2 className={styles.heading}>
          Let&apos;s <em>talk.</em>
        </h2>
        <p className={styles.blurb}>
          Whether it&apos;s a role, a project or a recipe swap, drop me a note
          and I&apos;ll get back to you.
        </p>

        <dl className={styles.details}>
          <div>
            <dt>Location</dt>
            <dd>Austin, Texas</dd>
          </div>
          <div>
            <dt>Elsewhere</dt>
            <dd className={styles.links}>
              <a href={GITHUB_URL} rel="noopener noreferrer" target="_blank">
                <GitHubIcon />
                GitHub
              </a>
              <a href={LINKEDIN_URL} rel="noopener noreferrer" target="_blank">
                <LinkedInIcon />
                LinkedIn
              </a>
            </dd>
          </div>
        </dl>
      </aside>

      <div className={styles.letter}>
        <ContactForm />
      </div>
    </div>
  </main>
);

export default Contact;
