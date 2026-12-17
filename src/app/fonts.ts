import {
  Caveat,
  IBM_Plex_Mono,
  Lora,
  Playfair_Display,
  Work_Sans,
} from 'next/font/google';

// Site-wide type, exposed as CSS variables on <body> (see layout.tsx):
// --font-display for headings, --font-serif for reading text,
// --font-sans for UI and labels, --font-hand for handwritten accents,
// --font-mono for code-like details.

export const playfair = Playfair_Display({
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '600', '700'],
});

export const lora = Lora({
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600'],
});

export const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600'],
});

export const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  weight: ['500', '700'],
});

export const plexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
});
