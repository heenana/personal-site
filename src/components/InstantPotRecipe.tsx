import styles from './InstantPotRecipe.module.css';
import { Lora, Playfair_Display, Work_Sans } from 'next/font/google';
import Link from 'next/link';
import { FC } from 'react';
import PotView from '@/components/PotView';
import { dualZoneRecipes, veggieSides } from '@/data/recipes/instant-pot';
import { POT_A_LABEL, POT_B_LABEL } from '@/data/recipes/instant-pot/pots';
import { Nutrition } from '@/data/recipes/instant-pot/types';

const playfair = Playfair_Display({
  style: ['normal', 'italic'],
  subsets: ['latin'],
  weight: ['400', '700'],
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const sideNames = veggieSides.map((s) =>
  s.name.replace(/\s*\(no cooking\)/i, '').toLowerCase(),
);

const nutritionRows: { key: keyof Nutrition; label: string; unit: string }[] = [
  { key: 'calories', label: 'Calories', unit: '' },
  { key: 'protein', label: 'Protein', unit: 'g' },
  { key: 'carbs', label: 'Carbs', unit: 'g' },
  { key: 'fat', label: 'Fat', unit: 'g' },
];

const IngredientList: FC<{ items: string[] }> = ({ items }) => (
  <ul className={`${styles.list} ${lora.className}`}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const InstantPotRecipe: FC<{ id: string }> = ({ id }) => {
  const index = dualZoneRecipes.findIndex((r) => r.id === id);
  const recipe = dualZoneRecipes[index];
  const prev = dualZoneRecipes[index - 1];
  const next = dualZoneRecipes[index + 1];
  const sideIsDish = sideNames.some((name) =>
    recipe.side.toLowerCase().includes(name),
  );
  // "25 min, at the table" / "15 min hands-on" -> big time + small note
  const [stampTime, stampNote = 'total'] = recipe.time.split(
    /,\s*|\s(?=hands-on)/,
  );

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <Link
          className={`${styles.backLink} ${workSans.className}`}
          href="/recipes/instant-pot"
        >
          ← All DualZone Dinners
        </Link>

        <PotView>
          <article className={styles.recipeCard}>
            {recipe.treat && (
              <span className={`${styles.treat} ${workSans.className}`}>
                Treat night
              </span>
            )}

            <header className={styles.header}>
              <div>
                <p className={`${styles.kicker} ${workSans.className}`}>
                  Recipe No. {String(index + 1).padStart(2, '0')}
                  <span> of {dualZoneRecipes.length}</span>
                </p>
                <h1 className={playfair.className}>{recipe.name}</h1>
                <ul className={`${styles.tags} ${workSans.className}`}>
                  <li className={styles.cuisineTag}>{recipe.cuisine}</li>
                  <li className={`${styles.meatTag} ${styles.potA}`}>
                    <span>{POT_A_LABEL}</span>
                    {recipe.potA.protein}
                  </li>
                  <li className={`${styles.vegTag} ${styles.potB}`}>
                    <span>{POT_B_LABEL}</span>
                    {recipe.potB.protein}
                  </li>
                </ul>
              </div>
              <div className={styles.stamp}>
                <span className={`${styles.stampTime} ${playfair.className}`}>
                  {stampTime}
                </span>
                <span className={`${styles.stampLabel} ${workSans.className}`}>
                  {stampNote}
                </span>
              </div>
            </header>

            <p className={`${styles.setting} ${workSans.className}`}>
              <span>Cooker setting</span>
              {recipe.cookingFunction}
            </p>

            <div className={styles.columns}>
              <section className={styles.ingredients}>
                <h2 className={playfair.className}>Ingredients</h2>

                <h3 className={`${styles.groupTitle} ${workSans.className}`}>
                  Shared, split between both pots
                </h3>
                <IngredientList items={recipe.shared} />

                <div className={`${styles.potGroup} ${styles.meatGroup} ${styles.potA}`}>
                  <h3 className={`${styles.groupTitle} ${workSans.className}`}>
                    Pot A · {POT_A_LABEL.toLowerCase()}
                  </h3>
                  <IngredientList items={recipe.potA.ingredients} />
                </div>

                <div className={`${styles.potGroup} ${styles.vegGroup} ${styles.potB}`}>
                  <h3 className={`${styles.groupTitle} ${workSans.className}`}>
                    Pot B · {POT_B_LABEL.toLowerCase()}
                  </h3>
                  <IngredientList items={recipe.potB.ingredients} />
                </div>
              </section>

              <div>
                <section>
                  <h2 className={playfair.className}>Method</h2>
                  <ol className={styles.steps}>
                    {recipe.method.map((step, i) => (
                      <li key={step}>
                        <span className={`${styles.stepNumber} ${playfair.className}`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <p className={lora.className}>{step}</p>
                      </li>
                    ))}
                  </ol>
                </section>

                <aside className={styles.sideNote}>
                  <p className={`${styles.sideLabel} ${workSans.className}`}>
                    On the side
                  </p>
                  <p className={lora.className}>
                    {recipe.side}
                    {sideIsDish && (
                      <>
                        {' '}
                        <Link
                          className={workSans.className}
                          href="/recipes/instant-pot#sides"
                        >
                          see how →
                        </Link>
                      </>
                    )}
                  </p>
                </aside>

                <section className={`${styles.nutrition} ${workSans.className}`}>
                  <h2>Nutrition Facts</h2>
                  <p className={styles.nutritionSub}>Per serving</p>
                  <table>
                    <thead>
                      <tr>
                        <th>
                          <span className={styles.srOnly}>Nutrient</span>
                        </th>
                        <th className={`${styles.num} ${styles.potA}`}>
                          {POT_A_LABEL}
                        </th>
                        <th className={`${styles.num} ${styles.potB}`}>
                          {POT_B_LABEL}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {nutritionRows.map(({ key, label, unit }) => (
                        <tr key={key}>
                          <th scope="row">{label}</th>
                          <td className={`${styles.num} ${styles.potA}`}>
                            {recipe.nutrition.potA[key]}
                            {unit}
                          </td>
                          <td className={`${styles.num} ${styles.potB}`}>
                            {recipe.nutrition.potB[key]}
                            {unit}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className={styles.nutritionNote}>
                    Includes the listed rice, pasta or bread, not the side.
                    Estimates from typical labels.
                  </p>
                </section>
              </div>
            </div>
          </article>
        </PotView>

        <nav aria-label="More recipes" className={styles.pager}>
          {prev ? (
            <Link href={`/recipes/instant-pot/${prev.id}`}>
              <span className={workSans.className}>← Previous</span>
              <strong className={playfair.className}>{prev.name}</strong>
            </Link>
          ) : (
            <Link href="/recipes/instant-pot">
              <span className={workSans.className}>← Back to</span>
              <strong className={playfair.className}>All recipes</strong>
            </Link>
          )}
          {next ? (
            <Link className={styles.next} href={`/recipes/instant-pot/${next.id}`}>
              <span className={workSans.className}>Next →</span>
              <strong className={playfair.className}>{next.name}</strong>
            </Link>
          ) : (
            <Link className={styles.next} href="/recipes/instant-pot#protein">
              <span className={workSans.className}>Next →</span>
              <strong className={playfair.className}>Protein pantry</strong>
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
};

export default InstantPotRecipe;
