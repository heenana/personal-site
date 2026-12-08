import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import InstantPotRecipe from '@/components/InstantPotRecipe';
import { dualZoneRecipes } from '@/data/recipes/instant-pot';

export function generateStaticParams() {
  return dualZoneRecipes.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const recipe = dualZoneRecipes.find((r) => r.id === id);
  return { title: recipe ? `${recipe.name} | DualZone Dinners` : 'DualZone Dinners' };
}

export default async function InstantPotRecipePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!dualZoneRecipes.some((r) => r.id === id)) {
    notFound();
  }

  return (
    <>
      <Header />
      <InstantPotRecipe id={id} />
    </>
  );
}
