'use client';

import { FC, ReactNode, useSyncExternalStore } from 'react';
import { Work_Sans } from 'next/font/google';
import styles from './InstantPotRecipe.module.css';
import { POT_A_LABEL, POT_B_LABEL } from '@/data/recipes/instant-pot/pots';

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

type View = 'both' | 'a' | 'b';

const STORAGE_KEY = 'dualzone-view';
const VIEWS: { label: string; value: View }[] = [
  { label: 'Both', value: 'both' },
  { label: POT_B_LABEL, value: 'b' },
  { label: POT_A_LABEL, value: 'a' },
];

// The chosen view is remembered across recipes via localStorage.
const listeners = new Set<() => void>();

const subscribe = (callback: () => void) => {
  listeners.add(callback);
  window.addEventListener('storage', callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', callback);
  };
};

const getSnapshot = (): View => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'a' || saved === 'b' ? saved : 'both';
  } catch {
    return 'both';
  }
};

const getServerSnapshot = (): View => 'both';

const setView = (view: View) => {
  try {
    localStorage.setItem(STORAGE_KEY, view);
  } catch {
    // Storage unavailable: the choice just won't persist.
  }
  listeners.forEach((listener) => listener());
};

const PotView: FC<{ children: ReactNode }> = ({ children }) => {
  const view = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <>
      <div
        aria-label="Show protein"
        className={`${styles.toggle} ${workSans.className}`}
        role="group"
      >
        {VIEWS.map(({ label, value }) => (
          <button
            key={value}
            aria-pressed={view === value}
            type="button"
            onClick={() => setView(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.potView} data-view={view}>
        {children}
      </div>
    </>
  );
};

export default PotView;
