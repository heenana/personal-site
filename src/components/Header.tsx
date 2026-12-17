'use client';

import { FC, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Header.module.css';

export const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/trips', label: 'Trips' },
  { href: '/recipes', label: 'Recipes' },
  { href: '/contact', label: 'Contact' },
];

const Header: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link className={styles.logo} href="/" onClick={closeMenu}>
          <span className={styles.name}>Heena Narottam</span>
          <span className={styles.role}>Senior Software Engineer</span>
        </Link>

        <nav aria-label="Main" className={styles.desktopNav}>
          {NAV_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              aria-current={isActive(href) ? 'page' : undefined}
              href={href}
            >
              {label}
            </Link>
          ))}
        </nav>

        <button
          aria-controls="mobile-nav"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className={`${styles.hamburger} ${isMenuOpen ? styles.open : ''}`}
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </button>
      </div>

      <nav
        aria-label="Main"
        className={`${styles.mobileNav} ${isMenuOpen ? styles.mobileNavOpen : ''}`}
        id="mobile-nav"
      >
        {NAV_LINKS.map(({ href, label }) => (
          <Link
            key={href}
            aria-current={isActive(href) ? 'page' : undefined}
            href={href}
            tabIndex={isMenuOpen ? undefined : -1}
            onClick={closeMenu}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
};

export default Header;
