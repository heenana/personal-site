import Header from '@/components/Header';
import styles from './recipe.module.css';
import Image from 'next/image';
import { Caveat, Lora, Playfair_Display, Work_Sans } from 'next/font/google';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { recipes } from '@/data/recipes/index';

const playfair = Playfair_Display({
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

// "30 minutes" -> "30 min" so the stamps stay compact
const shortTime = (time: string) =>
  time.replace(/minutes?/i, 'min').replace(/hours?/i, 'hr');

// "2 hours (plus overnight soaking)" -> main "2 hours", note "plus overnight soaking"
const splitNote = (text: string) => {
  const match = /^(.*?)\s*\((.+)\)$/.exec(text);
  return match ? { main: match[1], note: match[2] } : { main: text, note: '' };
};

export async function generateStaticParams() {
  return recipes.map((recipe) => ({
    id: recipe.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const recipe = recipes.find((r) => r.id === id);
  return { title: recipe ? `${recipe.name} | Recipes` : 'Recipes' };
}

export default async function RecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const index = recipes.findIndex((r) => r.id === id);

  if (index === -1) {
    notFound();
  }

  const recipe = recipes[index];
  const prev = recipes[index - 1];
  const next = recipes[index + 1];

  const stamps = [
    { label: 'Prep', value: recipe.prepTime },
    { label: 'Cook', value: recipe.cookTime },
    { label: 'Total', value: recipe.totalTime },
    { label: 'Serves', value: recipe.servings },
  ].filter((stamp): stamp is { label: string; value: string } =>
    Boolean(stamp.value),
  );

  return (
    <>
      <Header />
      <div className={styles.container}>
        <main className={styles.main}>
          <Link className={`${styles.backLink} ${workSans.className}`} href="/recipes">
            ← All recipes
          </Link>

          <article className={styles.recipeCard}>
            <header className={styles.header}>
              <div className={styles.headerText}>
                <p className={`${styles.kicker} ${caveat.className}`}>
                  {recipe.category.join(' · ')}
                </p>
                <h1 className={playfair.className}>{recipe.name}</h1>
                {recipe.description && (
                  <p className={`${styles.description} ${lora.className}`}>
                    {recipe.description}
                  </p>
                )}
                {stamps.length > 0 && (
                  <dl className={`${styles.stamps} ${workSans.className}`}>
                    {stamps.map(({ label, value }) => (
                      <div key={label} className={styles.stamp}>
                        <dt>{label}</dt>
                        <dd className={playfair.className}>
                          {splitNote(label === 'Serves' ? value : shortTime(value))
                            .main}
                          {splitNote(value).note && (
                            <small className={caveat.className}>
                              {splitNote(value).note}
                            </small>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>

              <div className={styles.polaroid}>
                <div className={styles.photo}>
                  <Image
                    fill
                    priority
                    alt={recipe.name}
                    sizes="(max-width: 968px) 100vw, 420px"
                    src={recipe.photo}
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <p className={`${styles.photoCaption} ${caveat.className}`}>
                  {recipe.name.toLowerCase()} ✿
                </p>
              </div>
            </header>

            <div className={styles.columns}>
              {recipe.ingredients && (
                <section>
                  <h2 className={playfair.className}>Ingredients</h2>
                  <ul className={`${styles.ingredients} ${lora.className}`}>
                    {recipe.ingredients.map((ingredient) =>
                      typeof ingredient === 'string' ? (
                        <li key={ingredient}>{ingredient}</li>
                      ) : (
                        <li key={ingredient.name}>
                          <Link href={ingredient.link}>{ingredient.name}</Link>
                        </li>
                      ),
                    )}
                  </ul>
                </section>
              )}

              <div>
                {recipe.instructions && (
                  <section>
                    <h2 className={playfair.className}>Method</h2>
                    <ol className={styles.steps}>
                      {recipe.instructions.map((instruction, i) => (
                        <li
                          key={
                            typeof instruction === 'string'
                              ? instruction
                              : instruction.step
                          }
                        >
                          <span
                            className={`${styles.stepNumber} ${caveat.className}`}
                          >
                            {i + 1}
                          </span>
                          {typeof instruction === 'string' ? (
                            <p className={lora.className}>{instruction}</p>
                          ) : (
                            <div>
                              <h3 className={workSans.className}>
                                {instruction.step.replace(/:$/, '')}
                              </h3>
                              <p className={lora.className}>
                                {instruction.details}
                              </p>
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>
                  </section>
                )}

                {recipe.tips && (
                  <aside className={styles.tipNote}>
                    <p className={`${styles.tipLabel} ${caveat.className}`}>
                      a little tip…
                    </p>
                    <p className={lora.className}>{recipe.tips}</p>
                  </aside>
                )}
              </div>
            </div>
          </article>

          <nav aria-label="More recipes" className={styles.pager}>
            {prev ? (
              <Link href={`/recipes/${encodeURIComponent(prev.id)}`}>
                <span className={caveat.className}>← previous recipe</span>
                <strong className={playfair.className}>{prev.name}</strong>
              </Link>
            ) : (
              <Link href="/recipes">
                <span className={caveat.className}>← back to</span>
                <strong className={playfair.className}>All recipes</strong>
              </Link>
            )}
            {next ? (
              <Link
                className={styles.next}
                href={`/recipes/${encodeURIComponent(next.id)}`}
              >
                <span className={caveat.className}>next recipe →</span>
                <strong className={playfair.className}>{next.name}</strong>
              </Link>
            ) : (
              <Link className={styles.next} href="/recipes/instant-pot">
                <span className={caveat.className}>next →</span>
                <strong className={playfair.className}>DualZone Dinners</strong>
              </Link>
            )}
          </nav>
        </main>
      </div>
    </>
  );
}
