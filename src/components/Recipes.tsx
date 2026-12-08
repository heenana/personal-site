'use client';

import styles from './Recipes.module.css';
import Image from 'next/image';
import { Caveat, Lora, Playfair_Display, Work_Sans } from 'next/font/google';
import { recipes } from '@/data/recipes/index';
import { dualZoneRecipes } from '@/data/recipes/instant-pot';
import { useState, useMemo, FC } from 'react';
import Link from 'next/link';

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
  weight: ['400', '500'],
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const boxCuisines = [...new Set(dualZoneRecipes.map((r) => r.cuisine))].slice(
  0,
  5,
);

const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);

// "30 minutes" -> "30 min" so it fits on the card footer
const shortTime = (time?: string) =>
  time?.replace(/minutes?/i, 'min').replace(/hours?/i, 'hr');

const Recipes: FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const cats = new Set<string>();
    recipes.forEach((recipe) => {
      recipe.category?.forEach((cat) => cats.add(cat));
    });
    return ['all', ...Array.from(cats).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filteredRecipes = useMemo(() => {
    if (selectedCategory === 'all') return recipes;
    return recipes.filter((recipe) =>
      recipe.category?.includes(selectedCategory),
    );
  }, [selectedCategory]);

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={`${styles.eyebrow} ${caveat.className}`}>
            from my kitchen
          </p>
          <h1 className={playfair.className}>Recipes</h1>
          <p className={`${styles.subtitle} ${playfair.className}`}>
            The things I cook on repeat
          </p>
        </header>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={playfair.className}>Instant Pot</h2>
            <span className={`${styles.sectionAside} ${caveat.className}`}>
              two pots, one sauce
            </span>
          </div>
          <Link className={styles.recipeBox} href="/recipes/instant-pot">
            <div className={styles.boxText}>
              <p className={`${styles.boxEyebrow} ${caveat.className}`}>
                from the recipe box
              </p>
              <h3 className={`${styles.boxTitle} ${playfair.className}`}>
                DualZone Dinners
              </h3>
              <p className={styles.boxDescription}>
                {dualZoneRecipes.length} weeknight dinners for two pots at once:
                one shared sauce and set of vegetables, with meat in one pot and
                a high-protein vegetarian version in the other.
              </p>
              <ul className={styles.boxTags}>
                {boxCuisines.map((cuisine) => (
                  <li key={cuisine}>{cuisine}</li>
                ))}
                <li>+ more</li>
              </ul>
              <span className={`${styles.boxCta} ${caveat.className}`}>
                open the recipe box →
              </span>
            </div>
            <div aria-hidden="true" className={styles.fan}>
              {dualZoneRecipes.slice(0, 3).map(({ id, name }, i) => (
                <span key={id} className={styles.fanCard}>
                  <span className={caveat.className}>no. {i + 1}</span>
                  <span className={playfair.className}>{name}</span>
                </span>
              ))}
            </div>
          </Link>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={playfair.className}>All Recipes</h2>
            <span className={`${styles.sectionAside} ${caveat.className}`}>
              the everyday collection
            </span>
          </div>

          <div
            aria-label="Filter by category"
            className={`${styles.tabs} ${workSans.className}`}
            role="group"
          >
            {categories.map((category) => (
              <button
                key={category}
                aria-pressed={selectedCategory === category}
                type="button"
                onClick={() => setSelectedCategory(category)}
              >
                {capitalize(category)}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filteredRecipes.map(
              ({ id, name, photo, category, description, totalTime, prepTime, servings }, i) => (
                <Link
                  key={id}
                  className={styles.card}
                  href={`/recipes/${encodeURIComponent(id)}`}
                >
                  <div className={styles.photo}>
                    <Image
                      fill
                      alt={name}
                      priority={i < 3}
                      sizes="(max-width: 640px) 100vw, (max-width: 968px) 50vw, 33vw"
                      src={photo}
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className={styles.caption}>
                    <ul className={`${styles.categories} ${workSans.className}`}>
                      {category.map((cat) => (
                        <li key={cat}>{cat}</li>
                      ))}
                    </ul>
                    <h3 className={`${styles.cardTitle} ${playfair.className}`}>
                      {name}
                    </h3>
                    {description && (
                      <p className={`${styles.cardDescription} ${lora.className}`}>
                        {description}
                      </p>
                    )}
                    <p className={`${styles.cardFooter} ${caveat.className}`}>
                      <span>{shortTime(totalTime ?? prepTime)}</span>
                      {servings && <span>serves {servings}</span>}
                    </p>
                  </div>
                </Link>
              ),
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Recipes;
