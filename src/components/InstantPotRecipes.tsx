'use client';

import styles from './InstantPotRecipes.module.css';
import { Caveat, Lora, Playfair_Display, Work_Sans } from 'next/font/google';
import Link from 'next/link';
import { FC, useMemo, useState } from 'react';
import {
  dualZoneRecipes,
  proteinToolkit,
  veggieSides,
} from '@/data/recipes/instant-pot';

const playfair = Playfair_Display({
  style: ['normal', 'italic'],
  subsets: ['latin'],
  weight: ['400', '700'],
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const notes = [
  {
    text: 'Split the shared ingredients between the pots. Only the protein changes.',
    title: 'Prep once, cook twice',
  },
  {
    text: 'Every vegetarian serving packs 31–50g of protein.',
    title: '30g+ veggie protein',
  },
  {
    text: 'Each 3.3-qt pot makes dinner plus a lunch for tomorrow.',
    title: '2 servings per pot',
  },
];

// Everything a search can match: name, cuisine, proteins and ingredients.
const searchIndex = new Map(
  dualZoneRecipes.map((r) => [
    r.id,
    [
      r.name,
      r.cuisine,
      r.potA.protein,
      r.potB.protein,
      ...r.shared,
      ...r.potA.ingredients,
      ...r.potB.ingredients,
    ]
      .join(' ')
      .toLowerCase(),
  ]),
);

const InstantPotRecipes: FC = () => {
  const [cuisine, setCuisine] = useState<string>('All');
  const [query, setQuery] = useState('');

  const cuisines = useMemo(
    () => ['All', ...new Set(dualZoneRecipes.map((r) => r.cuisine))],
    [],
  );

  const numbered = dualZoneRecipes.map((recipe, index) => ({
    number: index + 1,
    recipe,
  }));
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = numbered.filter(({ recipe }) => {
    if (cuisine !== 'All' && recipe.cuisine !== cuisine) return false;
    if (terms.length === 0) return true;
    const haystack = searchIndex.get(recipe.id) ?? '';
    return terms.every((term) => haystack.includes(term));
  });

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <Link className={`${styles.backLink} ${workSans.className}`} href="/recipes">
          ← Back to all recipes
        </Link>

        <header className={styles.header}>
          <p className={`${styles.eyebrow} ${caveat.className}`}>
            from the recipe box
          </p>
          <h1 className={playfair.className}>DualZone Dinners</h1>
          <p className={`${styles.subtitle} ${playfair.className}`}>
            Two pots, one sauce, dinner for everyone
          </p>
          <span aria-hidden="true" className={styles.ornament} />
          <p className={`${styles.lead} ${lora.className}`}>
            15 weeknight dinners for the Ninja MultiPot DualZone. Both pots
            share one sauce and one set of vegetables, with meat in{' '}
            <span className={styles.meatText}>Pot A</span> and a high-protein
            vegetarian version in <span className={styles.vegText}>Pot B</span>.
          </p>
        </header>

        <ul className={styles.notes}>
          {notes.map(({ title, text }, i) => (
            <li key={title} className={styles.note}>
              <span className={`${styles.noteNumber} ${playfair.className}`}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <strong className={playfair.className}>{title}</strong>
              <span className={lora.className}>{text}</span>
            </li>
          ))}
        </ul>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={playfair.className}>The Recipe Cards</h2>
            <span className={`${styles.sectionAside} ${playfair.className}`}>
              pick a card, any card
            </span>
          </div>

          <div className={styles.searchRow}>
            <label className={styles.search}>
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <span className={styles.srOnly}>Search recipes</span>
              <input
                className={workSans.className}
                placeholder="Search by dish, protein or ingredient…"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <p
              aria-live="polite"
              className={`${styles.resultCount} ${workSans.className}`}
            >
              {filtered.length === dualZoneRecipes.length
                ? `all ${filtered.length} cards`
                : `${filtered.length} of ${dualZoneRecipes.length} cards`}
            </p>
          </div>

          <div
            aria-label="Filter by cuisine"
            className={`${styles.tabs} ${workSans.className}`}
            role="group"
          >
            {cuisines.map((c) => (
              <button
                key={c}
                aria-pressed={cuisine === c}
                type="button"
                onClick={() => setCuisine(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <p className={playfair.className}>
                Nothing in the box matches that.
              </p>
              <button
                className={workSans.className}
                type="button"
                onClick={() => {
                  setQuery('');
                  setCuisine('All');
                }}
              >
                Clear search &amp; filters
              </button>
            </div>
          )}

          <div className={styles.grid}>
            {filtered.map(({ number, recipe }) => (
              <Link
                key={recipe.id}
                className={styles.card}
                href={`/recipes/instant-pot/${recipe.id}`}
              >
                {recipe.treat && (
                  <span className={`${styles.treat} ${workSans.className}`}>
                    Treat night
                  </span>
                )}
                <div className={styles.cardHeader}>
                  <span className={`${styles.number} ${playfair.className}`}>
                    No. {String(number).padStart(2, '0')}
                  </span>
                  <span className={`${styles.cuisine} ${workSans.className}`}>
                    {recipe.cuisine}
                  </span>
                </div>
                <h3 className={`${styles.cardTitle} ${playfair.className}`}>
                  {recipe.name}
                </h3>
                <ul className={`${styles.proteins} ${workSans.className}`}>
                  <li className={styles.meatRow}>
                    <span>Meat</span>
                    {recipe.potA.protein}
                  </li>
                  <li className={styles.vegRow}>
                    <span>Veg</span>
                    {recipe.potB.protein}
                  </li>
                </ul>
                <p className={`${styles.cardFooter} ${workSans.className}`}>
                  <span>{recipe.time}</span>
                  <span>{recipe.nutrition.potB.protein}g veg protein</span>
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.section} id="protein">
          <div className={styles.sectionHeader}>
            <h2 className={playfair.className}>The Protein Pantry</h2>
            <span className={`${styles.sectionAside} ${playfair.className}`}>
              stock up once
            </span>
          </div>
          <div className={styles.notebook}>
            <p className={`${styles.notebookIntro} ${lora.className}`}>
              The vegetarian proteins these recipes lean on. Amounts are
              approximate, so check your labels!
            </p>
            <table className={`${styles.table} ${workSans.className}`}>
              <thead>
                <tr>
                  <th>Protein</th>
                  <th>Serving</th>
                  <th className={styles.num}>Protein</th>
                  <th>Best for</th>
                </tr>
              </thead>
              <tbody>
                {proteinToolkit.map((p) => (
                  <tr key={p.name}>
                    <td data-label="Protein">
                      <strong>{p.name}</strong>
                    </td>
                    <td data-label="Serving">{p.serving}</td>
                    <td className={styles.num} data-label="Protein">
                      <span className={styles.gram}>{p.protein}</span>
                    </td>
                    <td data-label="Best for">{p.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={styles.section} id="sides">
          <div className={styles.sectionHeader}>
            <h2 className={playfair.className}>Quick Veggie Sides</h2>
            <span className={`${styles.sectionAside} ${playfair.className}`}>
              one skillet, 10 min or less
            </span>
          </div>
          <ul className={styles.sides}>
            {veggieSides.map((s) => (
              <li key={s.name} className={styles.side}>
                <div className={styles.sideTop}>
                  <strong className={playfair.className}>{s.name}</strong>
                  <span className={`${styles.cal} ${workSans.className}`}>
                    {s.calories} cal
                  </span>
                </div>
                <p className={lora.className}>{s.how}</p>
              </li>
            ))}
          </ul>
          <p className={`${styles.footnote} ${workSans.className}`}>
            Each side makes 2 servings. Calories are per serving.
          </p>
        </section>
      </main>
    </div>
  );
};

export default InstantPotRecipes;
